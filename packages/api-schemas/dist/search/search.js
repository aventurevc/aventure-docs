// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityPersonOwnerSchema } from "../entity/person-owner.js";
import { SearchCacheModeSchema } from "./cache-mode.js";
import { SearchFreshnessSchema } from "./freshness.js";
import { WebSearchCacheSourceSchema } from "../web/search-cache-source.js";
import { WebSearchProviderSchema } from "../web/search-provider.js";
import { WebSearchRecencySchema } from "../web/search-recency.js";
const SearchSchemaDefinition = z.object({
    /** Set true only when an unmarked amount in the search text is intentional. */
    allowSuspectedShellStrip: z.boolean().nullish(),
    /** Skip cache lookup and refresh from the search provider */
    bypassCache: z.boolean().default(false).optional(),
    /** Stable lookup text for cache keying when generated search text varies between runs */
    cacheKey: z.string().nullish(),
    /** use permits cached provider evidence; bypass and refresh require a new provider search. Captured evidence is always archived. Legacy bypassCache=true wins. */
    cacheMode: SearchCacheModeSchema.default("use").optional(),
    /** Permit compatible cached results from ANY provider by default, or restrict to PROVIDER. The provider field independently selects live misses; bypassCache skips every provider's cache. document.provider identifies the serving source. */
    cacheSource: WebSearchCacheSourceSchema.default("ANY").optional(),
    /** Deprecated alias for `provider: EXA_DEEP`; `true` with any other `provider` is refused with 400. */
    deep: z.boolean().default(false).optional(),
    /** Wait in-request for Google's AI Overview when Google defers it to a follow-up request, as it does for most company and person lookups: one extra SerpAPI search per overview not already stored. An explicit `true` also reruns a stored search older than SerpAPI's one-hour cache to get a fresh token (its one-minute overview token expired and the cache would return it unchanged). Without it, no deferred overview is fetched; one an earlier fetch stored still comes back at no extra cost. A fetch that returns no overview is not retried for six hours. An overview Google returns inline always comes back in `aiOverview` at no extra cost. Exa results never carry one. */
    deferredAiOverview: z.boolean().default(false).optional(),
    /** auto enforces bounded freshness cutoffs for time-sensitive queries and recent calendar dates before cache reuse; cached permits normal cache reuse without that cutoff. Explicit cacheMode bypass/refresh or bypassCache wins. */
    freshness: SearchFreshnessSchema.default("auto").optional(),
    /** Search language code */
    language: z.string().nullish(),
    /** Provider to search. Omitted uses the active tenant's search routing policy (runtimePolicy.policy.webRouting, weighted across PARALLEL, OXYLABS, CLORO, GOOGLE_GROUNDING, and EXA with ordered failover; legacy revisions without webRouting use web.internalProvider or web.externalProvider). Explicit PARALLEL, OXYLABS, CLORO, GOOGLE_GROUNDING, EXA, EXA_DEEP, and BRIGHT_DATA select that provider synchronously; GOOGLE_GROUNDING runs Google Search Grounding via the shared LLM gateway, EXA is instant search with highlights, EXA_DEEP is a slower, broader deep search (about 3-6 s), and none has a SerpAPI fallback. SERPAPI is retired for live routing whenever the tenant's active policy does not select SERPAPI (routing to the tenant's configured providers instead, while compatible stored SerpAPI captures may still serve under cacheSource: ANY). document.provider names the provider whose capture served the response. */
    provider: WebSearchProviderSchema.nullish(),
    /** Return only results dated within this window: Google's result date for CLORO, GOOGLE_GROUNDING, SERPAPI, and BRIGHT_DATA; the page's publication date for PARALLEL, EXA, and EXA_DEEP. OXYLABS does not support recency filtering (skipped during weighted routing and refused with 400 when requested explicitly). Omitted searches every date. */
    recency: WebSearchRecencySchema.nullish(),
    /** Search region code */
    region: z.string().nullish(),
    /** Maximum number of normalized results to keep */
    resultLimit: z.int().nullish(),
    /** Company or person this search is about; the stored result is filed under that record on a fetch or a cache hit. */
    retrievedFor: EntityPersonOwnerSchema.nullish(),
    /** Search text sent to the upstream web search provider, at most the search catalog's text.maxSearchTermLength characters; a longer query answers 422 naming that limit, so shorten it rather than retrying. */
    search: z.string(),
    /** Optional label for the calling application, up to 64 characters, stored with the search for attribution and abuse review. signal-gap-fill is reserved: POST /v1/web/search refuses it with 422 before any charge or provider call. */
    source: z.string().max(64).nullish(),
});
/**
 * Live web search request with cache controls
 *
 * @openapiSchema Search
 * @contractShape search.search
 * @contractRole canonical
 */
export const SearchSchema = SearchSchemaDefinition;
