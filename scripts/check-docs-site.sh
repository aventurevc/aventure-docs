#!/usr/bin/env bash
# Verify a published Fern site against the checked-in OpenAPI input.
#   scripts/check-docs-site.sh [site-base-url]
# Without a URL, validate documented Bash syntax without making requests.
# 1. The custom root <site>/llms.txt is byte-identical to fern/llms.txt.
# 2. Every operation in openapi/openapi.json has exactly one reference page in
#    <site>/api-reference/llms.txt (either directly or across its section
#    `.../llms.txt` indexes), and each page's Markdown declares the
#    expected METHOD and path (a missing page returns a 200 "similar pages"
#    stub, so status codes prove nothing).
# 3. The immutable OpenAPI artifact linked from the API overview page and
#    <site>/openapi/latest.json are byte-identical to the checked-in input.
# 4. The Fern-managed <site>/openapi.json still lists every operation.
# 5. The public agent-skill index is byte-identical to its checked-in source
#    and every advertised skill download matches its source SHA-256 digest.
#    The publisher uploads the bundle in both deploy modes, but the host
#    returns 404 for every skill path, so an unserved manifest is reported as
#    a warning until the host serves it; a served manifest is verified strictly.
# 6. The Markdown quickstart points to the data MCP and links to client guides.
# 7. Every concrete `redirects:` source in fern/docs.yml answers 3xx with its
#    destination. An empty list fails. Parameterized sources (`:name`) and
#    entries whose docs.yml comment says they only work behind an edge proxy
#    are listed by name as not checked. Prints redirects_checked=N.
# Requires Node.js 24 and Bash; site verification also needs cmp, curl, jq,
# shasum. Exit 1 on any discrepancy.
set -euo pipefail
# Pin byte-order collation so sort, uniq, and comm agree regardless of the caller's locale.
export LC_ALL=C

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
node --input-type=module - "$ROOT/fern/docs/pages" <<'NODE'
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const pageRoot = process.argv[2];
let checkedExamples = 0;
let failedExamples = 0;
for (const pageEntry of readdirSync(pageRoot, { recursive: true, withFileTypes: true })) {
  if (!pageEntry.isFile() || !pageEntry.name.endsWith('.mdx')) continue;
  const pagePath = join(pageEntry.parentPath, pageEntry.name);
  const pageText = readFileSync(pagePath, 'utf8');
  for (const bashFence of pageText.matchAll(/^( {0,3})```bash[^\r\n]*\r?\n([\s\S]*?)^ {0,3}```[ \t]*\r?$/gm)) {
    checkedExamples++;
    const source = bashFence[2].replace(new RegExp(`^ {0,${bashFence[1].length}}`, 'gm'), '');
    const syntaxResult = spawnSync('bash', ['-n'], {
      input: source, encoding: 'utf8', timeout: 5000,
    });
    if (syntaxResult.error) throw syntaxResult.error;
    if (syntaxResult.status !== 0) {
      failedExamples++;
      const lineNumber = pageText.slice(0, bashFence.index).split('\n').length;
      process.stderr.write(`${pagePath}:${lineNumber}\n${syntaxResult.stderr}`);
    }
  }
}
console.log(`documented_bash_examples=${checkedExamples}`);
process.exitCode = failedExamples > 0 ? 1 : 0;
NODE

[ "$#" -gt 0 ] || exit 0
BASE="${1:?usage: $0 [site-base-url]}"
BASE="${BASE%/}"
SPEC="$ROOT/openapi/openapi.json"
ROOT_LLMS="$ROOT/fern/llms.txt"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
CURL=(curl -fsSL --retry 3 --retry-delay 2 --retry-all-errors --max-time 30)

ops_of() { # spec file -> sorted "METHOD /path" lines
  jq -r '.paths | to_entries[] | .key as $p | .value | keys[]
         | select(IN("get","post","put","patch","delete","head","options","trace"))
         | ascii_upcase + " " + $p' "$1" | sort
}
ops_of "$SPEC" > "$TMP/expected"
# Each webhook also gets a reference page. Fern slugs it from the event name
# (dots become dashes) and shows its method with no URL, so the slug is the
# only identity the page carries.
{ cat "$TMP/expected"; jq -r '.webhooks // {} | keys[] | "WEBHOOK " + gsub("[.]"; "-")' "$SPEC"; } \
  | sort > "$TMP/expected_pages"
fail=0

# --- 1. custom root llms.txt -----------------------------------------------
"${CURL[@]}" "$BASE/llms.txt" > "$TMP/root-llms.txt"
if cmp -s "$ROOT_LLMS" "$TMP/root-llms.txt"; then
  echo custom_root_llms_identical=true
else
  echo custom_root_llms_identical=false
  fail=1
fi

# Fern prepends this text to Markdown before the first heading. The default
# promotes the docs-search server before a reader sees the data-server URL.
"${CURL[@]}" "$BASE/mcp.md" > "$TMP/mcp.md"
sed '/^## Choose Your AI App$/,$d' "$TMP/mcp.md" > "$TMP/mcp-intro"
if grep -Fq '/mcp/claude)' "$TMP/mcp.md" &&
   grep -Fq 'https://mcp.aventure.vc/mcp' "$TMP/mcp-intro" &&
   ! grep -Eiq 'connect to the MCP server at [^ ]*/_mcp/server' "$TMP/mcp-intro"; then
  echo markdown_connects_to_data_mcp=true
else
  echo markdown_connects_to_data_mcp=false
  fail=1
fi

# --- 2. generated API llms.txt operation pages -----------------------------
"${CURL[@]}" "$BASE/api-reference/llms.txt" > "$TMP/llms.txt"
: > "$TMP/pages"
extract_llms_pages() {
  local line
  local flat_prefix_re='^- .* > '
  local flat_link_re='\]\(([^)]+\.md)\)'
  local section_link_re='^- \[[^]]+\]\((https?://[^)]+/api-reference/[^)]+\.md)\)'
  while IFS= read -r line || [ -n "$line" ]; do
    line="${line%$'\r'}"
    # Support flat breadcrumb lines ("- <API> > <Section> [Title](.../slug.md)")
    # and section-scoped Markdown links ("- [Title](.../api-reference/<section>/<slug>.md)").
    if [[ "$line" =~ $flat_prefix_re ]] && [[ "$line" =~ $flat_link_re ]]; then
      printf '%s\n' "${BASH_REMATCH[1]}"
    elif [[ "$line" =~ $section_link_re ]]; then
      printf '%s\n' "${BASH_REMATCH[1]}"
    fi
  done
}
export -f extract_llms_pages
extract_llms_pages < "$TMP/llms.txt" >> "$TMP/pages"

# Fern's static renderer groups API reference pages under per-section llms.txt
# indexes listed in /api-reference/llms.txt. Fetch every referenced section index.
grep -oE '^- \[[^]]+\]\(https?://[^)]+/api-reference/[^)]+/llms\.txt\)' "$TMP/llms.txt" \
  | sed -E 's|^.*\((https?://[^)]+)\)$|\1|' > "$TMP/sections" || true
if [ -s "$TMP/sections" ]; then
  mkdir -p "$TMP/sectionfetch"
  export TMP CURL_MAX_TIME=30
  fetch_section() {
    local idx="$1" url="$2" body out
    out="$TMP/sectionfetch/$idx"
    if ! body="$(curl -fsSL --retry 3 --retry-delay 2 --retry-all-errors --max-time "$CURL_MAX_TIME" "$url")"; then
      printf '%s\n' "$url" > "$out.err"
      return 0
    fi
    extract_llms_pages <<<"$body" > "$out.pages"
  }
  export -f fetch_section
  nl -ba "$TMP/sections" | xargs -P 8 -n 2 bash -c 'fetch_section "$1" "$2"' _
  cat "$TMP/sectionfetch"/*.err > "$TMP/section_errors" 2>/dev/null || : > "$TMP/section_errors"
  if [ -s "$TMP/section_errors" ]; then
    printf 'section_index_fetch_failed=%s\n' "$(wc -l < "$TMP/section_errors" | tr -d ' ')"
    sed 's/^/  /' "$TMP/section_errors"
    echo RESULT=FAIL
    exit 1
  fi
  cat "$TMP/sectionfetch"/*.pages >> "$TMP/pages" 2>/dev/null || :
fi
[ -s "$TMP/pages" ] || { echo "llms_operation_pages=0 (empty llms.txt or changed line format)"; echo RESULT=FAIL; exit 1; }
: > "$TMP/found"
: > "$TMP/unparsed"
# One reference page per operation is ~170 round trips. Serially that is ~45s per
# run and the caller retries this whole script while the edge catches up, so the
# fetches dominate the job. They are independent reads: run them concurrently and
# give each worker its own output file, because appending to one file from
# parallel writers interleaves lines.
mkdir -p "$TMP/pagefetch"
export TMP CURL_MAX_TIME=30
fetch_page() {
  local url="$1" body line method full path out
  out="$TMP/pagefetch/$(printf '%s' "$url" | shasum -a 256 | cut -d' ' -f1)"
  body="$(curl -fsSL --retry 3 --retry-delay 2 --retry-all-errors \
    --max-time "$CURL_MAX_TIME" "$url" || true)"
  line="$(grep -m1 -oE '^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS|TRACE) https?://[^ ]+' <<<"$body" || true)"
  if [ -z "$line" ]; then
    if grep -qE '^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS|TRACE) *$' <<<"$body"; then
      printf 'WEBHOOK %s\t%s\n' "$(basename "$url" .md)" "$url" > "$out.found"
    else
      printf '%s\n' "$url" > "$out.unparsed"
    fi
    return 0
  fi
  method="${line%% *}"; full="${line#* }"
  path="/${full#*://*/}"
  printf '%s %s\t%s\n' "$method" "$path" "$url" > "$out.found"
}
export -f fetch_page
xargs -P 8 -I{} bash -c 'fetch_page "$1"' _ {} < "$TMP/pages"
cat "$TMP/pagefetch"/*.found > "$TMP/found" 2>/dev/null || :
cat "$TMP/pagefetch"/*.unparsed > "$TMP/unparsed" 2>/dev/null || :
cut -f1 "$TMP/found" | sort > "$TMP/found_ops"
comm -23 "$TMP/expected_pages" <(sort -u "$TMP/found_ops") > "$TMP/missing"
comm -13 "$TMP/expected_pages" <(sort -u "$TMP/found_ops") > "$TMP/extra"
uniq -d "$TMP/found_ops" > "$TMP/dup"

report() { # label file
  local n; n=$(wc -l < "$2" | tr -d ' ')
  printf '%s=%s\n' "$1" "$n"
  if [ "$n" -gt 0 ]; then sed 's/^/  /' "$2"; fail=1; fi
}
printf 'spec_operations=%s\nllms_operation_pages=%s\n' "$(wc -l < "$TMP/expected" | tr -d ' ')" "$(wc -l < "$TMP/pages" | tr -d ' ')"
report missing_pages "$TMP/missing"
report extra_pages "$TMP/extra"
report duplicate_pages "$TMP/dup"
report unparsed_pages "$TMP/unparsed"

# --- 3. immutable artifact linked from the API overview page ---------------
# Publication pins the Download to the immutable public API commit.
artifact_url="$("${CURL[@]}" "$BASE/api-reference" | grep -oE 'https://raw\.githubusercontent\.com/aventurevc/aventure-docs/[0-9a-f]{40}/openapi/openapi\.json' | head -n1 || true)"
if [ -z "$artifact_url" ]; then
  echo "artifact_link=missing"; fail=1
else
  "${CURL[@]}" "$artifact_url" -o "$TMP/artifact.json"
  want="$(shasum -a 256 "$SPEC" | cut -d' ' -f1)"
  got="$(shasum -a 256 "$TMP/artifact.json" | cut -d' ' -f1)"
  printf 'artifact_url=%s\nartifact_sha256=%s\nexpected_sha256=%s\n' "${artifact_url%%\?*}" "$got" "$want"
  if [ "$want" = "$got" ]; then echo artifact_identical=true; else echo artifact_identical=false; fail=1; fi
fi

if "${CURL[@]}" "$BASE/openapi/latest.json" -o "$TMP/stable-artifact.json"; then
  echo stable_artifact_available=true
  if cmp -s "$SPEC" "$TMP/stable-artifact.json"; then
    echo stable_artifact_identical=true
  else
    echo stable_artifact_identical=false
    fail=1
  fi
else
  echo stable_artifact_available=false
  fail=1
fi

# --- 4. Fern-managed spec still carries every operation --------------------
"${CURL[@]}" "$BASE/openapi.json" > "$TMP/managed.json"
ops_of "$TMP/managed.json" > "$TMP/managed_ops"
printf 'managed_version=%s\nmanaged_operations=%s\n' "$(jq -r .info.version "$TMP/managed.json")" "$(wc -l < "$TMP/managed_ops" | tr -d ' ')"
comm -23 "$TMP/expected" "$TMP/managed_ops" > "$TMP/managed_missing"
report managed_missing_operations "$TMP/managed_missing"
comm -13 "$TMP/expected" "$TMP/managed_ops" > "$TMP/managed_extra"
report managed_extra_operations "$TMP/managed_extra"

# --- 5. public agent-skill discovery bytes ----------------------------------
if "${CURL[@]}" "$BASE/.well-known/agent-skills/index.json" -o "$TMP/skill-index.json"; then
  if cmp -s "$ROOT/fern/.well-known/agent-skills/index.json" "$TMP/skill-index.json"; then
    echo agent_skill_index_identical=true
    while IFS=$'\t' read -r name path digest; do
      if ! "${CURL[@]}" "$BASE$path" > "$TMP/skill-artifact"; then
        printf 'skill_download_available=false name=%s\n' "$name"
        fail=1
        continue
      fi
      actual="sha256:$(shasum -a 256 "$TMP/skill-artifact" | cut -d' ' -f1)"
      if [ "$actual" = "$digest" ]; then
        printf 'skill_download_identical=true name=%s\n' "$name"
      else
        printf 'skill_download_identical=false name=%s\n' "$name"
        fail=1
      fi
    done < <(jq -r '.skills[] | [.name, .url, .digest] | @tsv' "$ROOT/fern/.well-known/agent-skills/index.json")
  else
    echo agent_skill_index_identical=false
    fail=1
  fi
else
  # The host 404s the skill paths while still accepting the upload; that is a
  # host defect this repository cannot fix, so warn without failing the publish.
  echo "warning: agent_skill_index_fetch=FAILED (host does not serve the uploaded skill paths)"
  echo agent_skill_index_served=false
fi

# --- 7. redirects declared in fern/docs.yml ---------------------------------
# Emit "source<TAB>destination<TAB>edge" per entry; edge=1 for entries in a
# comment block saying they only take effect behind an edge proxy.
awk '
  /^redirects:/ { in_block = 1; next }
  in_block && /^[^ #]/ { in_block = 0 }
  !in_block { next }
  /^[[:space:]]*#/ { if (seen_entry) edge = 0; seen_entry = 0; if ($0 ~ /behind an edge proxy/) edge = 1; next }
  /^[[:space:]]*- source:/ { sub(/^[^:]*:[[:space:]]*/, ""); gsub(/^"|"$/, ""); src = $0; seen_entry = 1; next }
  /^[[:space:]]*destination:/ { sub(/^[^:]*:[[:space:]]*/, ""); gsub(/^"|"$/, ""); printf "%s\t%s\t%s\n", src, $0, edge }
' "$ROOT/fern/docs.yml" > "$TMP/redirects"
redirects_declared=$(wc -l < "$TMP/redirects" | tr -d ' ')
printf 'redirects_declared=%s\n' "$redirects_declared"
if [ "$redirects_declared" -eq 0 ]; then
  echo "redirects_checked=0 (fern/docs.yml declares no redirects or the layout changed)"
  fail=1
else
  awk -F'\t' '$1 ~ /:/ || $3 == 1 { print $1 }' "$TMP/redirects" > "$TMP/redirects_skipped"
  awk -F'\t' '$1 !~ /:/ && $3 != 1' "$TMP/redirects" > "$TMP/redirects_concrete"
  mkdir -p "$TMP/redirectfetch"
  check_redirect() {
    local source="$1" destination="$2" out status location want
    out="$TMP/redirectfetch/$(printf '%s' "$source" | shasum -a 256 | cut -d' ' -f1)"
    read -r status location < <(curl -sS -o /dev/null --retry 3 --retry-delay 2 --retry-all-errors \
      --max-time 30 -w '%{http_code} %{redirect_url}\n' "$BASE$source" || echo "000 ")
    # A relative destination is served on whichever host answered; compare its path.
    case "$destination" in
      /*) location="/${location#*://*/}" ;;
    esac
    want="$destination"
    if [[ "$status" =~ ^30[1278]$ ]] && [ "$location" = "$want" ]; then
      printf '%s\n' "$source" > "$out.ok"
    else
      printf '%s status=%s location=%s expected=%s\n' "$source" "$status" "$location" "$want" > "$out.bad"
    fi
  }
  export -f check_redirect
  export BASE TMP
  while IFS=$'\t' read -r source destination _; do
    printf '%s\0%s\0' "$source" "$destination"
  done < "$TMP/redirects_concrete" | xargs -0 -n 2 -P 8 bash -c 'check_redirect "$1" "$2"' _
  cat "$TMP"/redirectfetch/*.bad > "$TMP/redirects_bad" 2>/dev/null || : > "$TMP/redirects_bad"
  printf 'redirects_checked=%s\n' "$(find "$TMP/redirectfetch" -name '*.ok' | wc -l | tr -d ' ')"
  report redirects_failed "$TMP/redirects_bad"
  printf 'redirects_not_checked=%s\n' "$(wc -l < "$TMP/redirects_skipped" | tr -d ' ')"
  sed 's/^/  not checked (parameterized or edge-proxy only): /' "$TMP/redirects_skipped"
  if [ "$(find "$TMP/redirectfetch" -name '*.ok' | wc -l)" -eq 0 ]; then
    echo "redirects_checked=0: no concrete redirect was verified"
    fail=1
  fi
fi

if [ "$fail" -eq 0 ]; then echo RESULT=PASS; else echo RESULT=FAIL; fi
exit "$fail"
