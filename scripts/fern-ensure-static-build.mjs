import { existsSync, readFileSync, realpathSync } from 'node:fs';

const STATUS_VALUES = new Set([
  'created',
  'already-running',
  'host-not-enabled',
  'disabled',
  'not-published',
  'up-to-date',
  'busy',
]);
const OUTCOME_VALUES = new Set([
  'succeeded',
  'failed',
  'timed-out',
  'gone',
  'unrouted',
  'queued',
]);
const ERROR_CODES = new Set([
  'BAD_REQUEST',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'NOT_FOUND',
  'METHOD_NOT_SUPPORTED',
  'NOT_ACCEPTABLE',
  'TIMEOUT',
  'CONFLICT',
  'PRECONDITION_FAILED',
  'PAYLOAD_TOO_LARGE',
  'UNSUPPORTED_MEDIA_TYPE',
  'UNPROCESSABLE_CONTENT',
  'TOO_MANY_REQUESTS',
  'CLIENT_CLOSED_REQUEST',
  'INTERNAL_SERVER_ERROR',
  'NOT_IMPLEMENTED',
  'BAD_GATEWAY',
  'SERVICE_UNAVAILABLE',
  'GATEWAY_TIMEOUT',
]);
const ERROR_NAMES = new Set(['Error', 'TypeError', 'SyntaxError', 'AbortError', 'TimeoutError']);
const FALLBACK_STATUSES = new Set(['host-not-enabled', 'disabled', 'not-published']);
const FALLBACK_OUTCOMES = new Set(['unrouted', 'gone']);
const RETRY_STATUSES = new Set(['already-running', 'busy']);
const LEDGER_FINISH_PATTERN =
  /\[ledger\] Finished in \d+ms — deploymentId=([A-Za-z0-9_-]{1,64}), reused=(?:true|false)/g;

function allowEnum(value, allowed) {
  if (value == null) return 'absent';
  return typeof value === 'string' && allowed.has(value) ? value : 'other';
}

function unquoteYamlScalar(raw) {
  const withoutComment = raw.replace(/\s+#.*$/, '').trim();
  if (
    (withoutComment.startsWith('"') && withoutComment.endsWith('"')) ||
    (withoutComment.startsWith("'") && withoutComment.endsWith("'"))
  ) {
    return withoutComment.slice(1, -1).trim();
  }
  return withoutComment;
}

function parseExpectedDeploymentId(publishLogPath) {
  if (!publishLogPath || !existsSync(publishLogPath)) return null;
  const text = readFileSync(publishLogPath, 'utf8');
  let latest = null;
  for (const match of text.matchAll(LEDGER_FINISH_PATTERN)) {
    latest = match[1];
  }
  return latest;
}

function parseTargetsFromDocsYml(docsYmlPath) {
  const text = readFileSync(docsYmlPath, 'utf8');
  let inInstances = false;
  let instanceUrl = null;
  let customDomain = null;
  for (const rawLine of text.split(/\r?\n/)) {
    if (/^instances:\s*(?:#.*)?$/.test(rawLine)) {
      inInstances = true;
      continue;
    }
    if (!inInstances) continue;
    if (/^\S/.test(rawLine)) break;
    const urlMatch = rawLine.match(/^\s*-\s*url:\s*(.+)$/) ?? rawLine.match(/^\s+url:\s*(.+)$/);
    if (urlMatch && !instanceUrl) {
      instanceUrl = unquoteYamlScalar(urlMatch[1]);
      continue;
    }
    const customMatch =
      rawLine.match(/^\s*-\s*custom-domain:\s*(.+)$/) ??
      rawLine.match(/^\s+custom-domain:\s*(.+)$/);
    if (customMatch && !customDomain) {
      customDomain = unquoteYamlScalar(customMatch[1]);
    }
  }
  const targets = [];
  const seen = new Set();
  for (const [label, domain] of [
    ['custom', customDomain],
    ['instance', instanceUrl],
  ]) {
    if (domain && !seen.has(domain)) {
      seen.add(domain);
      targets.push({ label, domain });
    }
  }
  return targets;
}

async function postJson(fetchImpl, url, token, payload, timeoutMs) {
  const start = performance.now();
  try {
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await response.text();
    let body = null;
    try {
      const parsed = text ? JSON.parse(text) : null;
      body = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
    } catch {
      body = null;
    }
    return {
      ok: response.ok,
      httpStatus: response.status,
      body,
      errorName: null,
      durationMs: Math.round(performance.now() - start),
    };
  } catch (error) {
    return {
      ok: false,
      httpStatus: null,
      body: null,
      errorName: allowEnum(error?.name, ERROR_NAMES),
      durationMs: Math.round(performance.now() - start),
    };
  }
}

export async function ensureStaticBuild({
  token,
  publishLogPath,
  docsYmlPath = 'fern/docs.yml',
  baseUrl = 'https://registry.buildwithfern.com',
  fetchImpl = globalThis.fetch,
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  maxWaitMs = 300_000,
  requestTimeoutMs = 240_000,
  pollIntervalMs = 10_000,
}) {
  if (typeof token !== 'string' || token.trim().length === 0) {
    throw new Error('FERN_TOKEN is required to inspect or trigger Fern static builds.');
  }
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const expectedDeploymentId = parseExpectedDeploymentId(publishLogPath);
  const targets = parseTargetsFromDocsYml(docsYmlPath);
  if (targets.length === 0) {
    throw new Error(`No instances found in ${docsYmlPath}.`);
  }

  async function checkServing(target) {
    const result = await postJson(
      fetchImpl,
      `${normalizedBase}/docs-ledger/static-build/serving-host`,
      token,
      { domain: target.domain, basepath: '' },
      Math.min(30_000, requestTimeoutMs),
    );
    if (result.errorName != null) {
      console.log(
        `[static-serving] target=${target.label} error errorName=${result.errorName} durationMs=${result.durationMs}`,
      );
      return { ok: false, httpStatus: null, routable: false, deploymentId: null };
    }
    const routable = Boolean(result.body?.routable);
    const deploymentId =
      typeof result.body?.deploymentId === 'string' && result.body.deploymentId.length > 0
        ? result.body.deploymentId
        : null;
    const matchesFinish = Boolean(expectedDeploymentId && deploymentId === expectedDeploymentId);
    console.log(
      `[static-serving] target=${target.label} httpStatus=${result.httpStatus} routable=${routable} hasDeployment=${deploymentId != null} matchesFinish=${matchesFinish}`,
    );
    return { ok: result.ok, httpStatus: result.httpStatus, routable, deploymentId };
  }

  const initialDeploymentIds = new Map();
  for (const target of targets) {
    const serving = await checkServing(target);
    initialDeploymentIds.set(target.domain, serving.deploymentId);
    if (expectedDeploymentId && serving.routable && serving.deploymentId === expectedDeploymentId) {
      return { triggered: false, converged: true };
    }
  }

  const deadline = Date.now() + maxWaitMs;
  const replaceSent = new Set();
  let triggered = false;

  for (const target of targets) {
    while (Date.now() < deadline) {
      const firstForTarget = !replaceSent.has(target.domain);
      replaceSent.add(target.domain);
      triggered = true;
      const payload = firstForTarget
        ? { domain: target.domain, basepath: '', replaceFinished: true, priority: 'publish' }
        : { domain: target.domain, basepath: '', priority: 'publish' };
      const remainingMs = Math.max(1_000, deadline - Date.now());
      const result = await postJson(
        fetchImpl,
        `${normalizedBase}/docs-ledger/static-build`,
        token,
        payload,
        Math.min(requestTimeoutMs, remainingMs),
      );
      if (result.errorName != null) {
        console.log(
          `[static-build] target=${target.label} error errorName=${result.errorName} durationMs=${result.durationMs}`,
        );
        if (Date.now() >= deadline) break;
        await sleep(Math.min(pollIntervalMs, Math.max(0, deadline - Date.now())));
        const serving = await checkServing(target);
        if (hasConverged(serving, expectedDeploymentId, initialDeploymentIds.get(target.domain))) {
          return { triggered, converged: true };
        }
        continue;
      }
      const status = allowEnum(result.body?.status, STATUS_VALUES);
      const outcome = allowEnum(result.body?.outcome, OUTCOME_VALUES);
      const code = allowEnum(result.body?.code, ERROR_CODES);
      console.log(
        `[static-build] target=${target.label} httpStatus=${result.httpStatus} status=${status} outcome=${outcome} code=${code} durationMs=${result.durationMs}`,
      );
      if (status === 'up-to-date' || outcome === 'succeeded') {
        await checkServing(target);
        return { triggered, converged: true };
      }
      if (!result.ok || FALLBACK_STATUSES.has(status) || FALLBACK_OUTCOMES.has(outcome)) {
        break;
      }
      if (RETRY_STATUSES.has(status) || outcome === 'queued') {
        if (Date.now() >= deadline) break;
        await sleep(Math.min(pollIntervalMs, Math.max(0, deadline - Date.now())));
        const serving = await checkServing(target);
        if (hasConverged(serving, expectedDeploymentId, initialDeploymentIds.get(target.domain))) {
          return { triggered, converged: true };
        }
        continue;
      }
      break;
    }
  }

  return { triggered, converged: false };
}

function hasConverged(serving, expectedDeploymentId, initialDeploymentId) {
  if (!serving.deploymentId) return false;
  if (expectedDeploymentId && serving.deploymentId === expectedDeploymentId) return true;
  return serving.deploymentId !== initialDeploymentId;
}

if (
  process.argv[1] &&
  existsSync(process.argv[1]) &&
  realpathSync(process.argv[1]) === realpathSync(import.meta.filename)
) {
  const [, , publishLogPath, docsYmlPath = 'fern/docs.yml'] = process.argv;
  await ensureStaticBuild({
    token: process.env.FERN_TOKEN,
    publishLogPath,
    docsYmlPath,
  });
}
