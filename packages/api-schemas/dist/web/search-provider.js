// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const WebSearchProviderSchemaKnownMembers = z.enum([
    "SERPAPI",
    "EXA",
    "EXA_DEEP",
    "BRIGHT_DATA",
    "PARALLEL",
    "OXYLABS",
    "CLORO",
    "GOOGLE_GROUNDING",
]);
/**
 * Upstream web search provider: SERPAPI is Google results through SerpAPI, EXA is Exa's instant search with highlights, EXA_DEEP is Exa's slower, broader deep search, BRIGHT_DATA is Google results through Bright Data's SERP access, PARALLEL is Parallel's web search API, OXYLABS is Oxylabs' real-time Google search API, CLORO is Google results through Cloro, and GOOGLE_GROUNDING is Google Search with a written answer, for callers it is enabled for.
 *
 * @openapiSchema WebSearchProvider
 * @contractShape web.search-provider
 * @contractRole canonical
 */
export const WebSearchProviderSchema = Object.assign(z.union([WebSearchProviderSchemaKnownMembers, z.string()]), { enum: WebSearchProviderSchemaKnownMembers.enum });
