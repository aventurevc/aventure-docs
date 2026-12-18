import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { ensureStaticBuild } from './fern-ensure-static-build.mjs';

function makeFixtures(deploymentId = '01a28b0e-292f-7321-b706-18f2f0220a8c') {
  const dir = mkdtempSync(join(tmpdir(), 'fern-static-build-test-'));
  const publishLogPath = join(dir, 'fern-publish.log');
  const docsYmlPath = join(dir, 'docs.yml');
  writeFileSync(
    publishLogPath,
    `[ledger] Finished in 2863ms — deploymentId=${deploymentId}, reused=false\n`,
  );
  writeFileSync(
    docsYmlPath,
    [
      'instances:',
      '  - url: aventurevc.docs.buildwithfern.com',
      '    custom-domain: docs.aventure.vc',
      'title: Test Docs',
      '',
    ].join('\n'),
  );
  return { dir, publishLogPath, docsYmlPath };
}

async function withServer(handler, run) {
  const requests = [];
  const server = createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const bodyText = Buffer.concat(chunks).toString('utf8');
    const body = bodyText ? JSON.parse(bodyText) : null;
    requests.push({
      method: req.method,
      url: req.url,
      authorization: req.headers.authorization,
      body,
    });
    const reply = handler(req.url, body, requests.length, requests);
    res.writeHead(reply.status ?? 200, { 'content-type': 'application/json' });
    res.end(JSON.stringify(reply.body));
  }).listen(0, '127.0.0.1');
  await once(server, 'listening');

  const lines = [];
  const originalLog = console.log;
  console.log = (line) => lines.push(line);
  try {
    const result = await run(`http://127.0.0.1:${server.address().port}`, requests, lines);
    return { result, requests, lines };
  } finally {
    console.log = originalLog;
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
}

test('skips static-build trigger when serving-host already matches the finished deployment', async () => {
  const { dir, publishLogPath, docsYmlPath } = makeFixtures('dep-new');
  try {
    const { result, requests } = await withServer(
      (url, body) => {
        assert.equal(url, '/docs-ledger/static-build/serving-host');
        assert.equal(body.domain, 'docs.aventure.vc');
        return { body: { routable: true, deploymentId: 'dep-new', servingHost: 'SECRET_HOST' } };
      },
      (baseUrl) =>
        ensureStaticBuild({
          token: 'SECRET_TOKEN',
          publishLogPath,
          docsYmlPath,
          baseUrl,
          sleep: async () => {},
        }),
    );
    assert.deepEqual(result, { triggered: false, converged: true });
    assert.equal(requests.length, 1);
    assert.equal(requests[0].authorization, 'Bearer SECRET_TOKEN');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('falls back from custom to instance domain and omits replaceFinished on queued retries', async () => {
  const { dir, publishLogPath, docsYmlPath } = makeFixtures('dep-new');
  try {
    let instanceBuildCalls = 0;
    let instanceServingCalls = 0;
    const { result, requests, lines } = await withServer(
      (url, body) => {
        if (url === '/docs-ledger/static-build/serving-host') {
          if (body.domain === 'docs.aventure.vc') {
            return { body: { routable: true, deploymentId: 'dep-old', servingHost: 'SECRET_HOST' } };
          }
          instanceServingCalls++;
          return {
            body: {
              routable: true,
              deploymentId: instanceServingCalls >= 2 ? 'dep-new' : 'dep-old',
              servingHost: 'SECRET_HOST',
            },
          };
        }
        assert.equal(url, '/docs-ledger/static-build');
        if (body.domain === 'docs.aventure.vc') {
          assert.equal(body.replaceFinished, true);
          assert.equal(body.priority, 'publish');
          return {
            body: {
              status: 'host-not-enabled',
              outcome: 'unrouted',
              jobName: 'SECRET_JOB',
              host: 'SECRET_HOST',
            },
          };
        }
        instanceBuildCalls++;
        if (instanceBuildCalls === 1) {
          assert.equal(body.replaceFinished, true);
          assert.equal(body.priority, 'publish');
          return {
            body: {
              status: 'already-running',
              outcome: 'queued',
              jobName: 'SECRET_JOB',
              host: 'SECRET_HOST',
            },
          };
        }
        assert.equal('replaceFinished' in body, false);
        return { body: { status: 'created', outcome: 'succeeded' } };
      },
      (baseUrl) =>
        ensureStaticBuild({
          token: 'SECRET_TOKEN',
          publishLogPath,
          docsYmlPath,
          baseUrl,
          sleep: async () => {},
          pollIntervalMs: 1,
          maxWaitMs: 10_000,
        }),
    );

    assert.deepEqual(result, { triggered: true, converged: true });
    assert.equal(instanceBuildCalls, 1);
    assert.ok(requests.some((r) => r.url === '/docs-ledger/static-build' && r.body.domain === 'docs.aventure.vc'));
    assert.ok(
      requests.some(
        (r) =>
          r.url === '/docs-ledger/static-build' &&
          r.body.domain === 'aventurevc.docs.buildwithfern.com' &&
          r.body.replaceFinished === true,
      ),
    );
    const joined = lines.join('\n');
    assert.ok(!joined.includes('SECRET'));
    assert.match(joined, /\[static-build\] target=custom httpStatus=200 status=host-not-enabled outcome=unrouted code=absent durationMs=\d+/);
    assert.match(joined, /\[static-build\] target=instance httpStatus=200 status=already-running outcome=queued code=absent durationMs=\d+/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('retries without replaceFinished after already-running when serving-host stays stale and never leaks secrets', async () => {
  const { dir, publishLogPath, docsYmlPath } = makeFixtures('dep-new');
  try {
    const buildBodies = [];
    const { result, lines } = await withServer(
      (url, body) => {
        if (url === '/docs-ledger/static-build/serving-host') {
          return {
            body: {
              routable: true,
              deploymentId: 'dep-old',
              servingHost: 'SECRET_SERVING_HOST',
            },
          };
        }
        buildBodies.push(body);
        if (buildBodies.length === 1) {
          return {
            body: {
              status: 'already-running',
              outcome: 'queued',
              code: 'SECRET_UNKNOWN_CODE',
              message: 'SECRET_MESSAGE',
              jobName: 'SECRET_JOB',
              host: 'SECRET_HOST',
            },
          };
        }
        return {
          body: {
            status: 'created',
            outcome: 'succeeded',
            message: 'SECRET_MESSAGE',
          },
        };
      },
      (baseUrl) =>
        ensureStaticBuild({
          token: 'SECRET_TOKEN',
          publishLogPath,
          docsYmlPath,
          baseUrl,
          sleep: async () => {},
          pollIntervalMs: 1,
          maxWaitMs: 10_000,
        }),
    );

    assert.deepEqual(result, { triggered: true, converged: true });
    assert.equal(buildBodies.length, 2);
    assert.equal(buildBodies[0].replaceFinished, true);
    assert.equal('replaceFinished' in buildBodies[1], false);
    const joined = lines.join('\n');
    assert.ok(!joined.includes('SECRET'));
    assert.match(joined, /code=other/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
