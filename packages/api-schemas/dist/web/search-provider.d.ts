import { z } from "zod/v4";
/**
 * Upstream web search provider: SERPAPI is Google results through SerpAPI, EXA is Exa's instant search with highlights, EXA_DEEP is Exa's slower, broader deep search, BRIGHT_DATA is Google results through Bright Data's SERP access, PARALLEL is Parallel's web search API, OXYLABS is Oxylabs' real-time Google search API, CLORO is Google results through Cloro, and GOOGLE_GROUNDING is Google Search with a written answer, for callers it is enabled for.
 *
 * @openapiSchema WebSearchProvider
 * @contractShape web.search-provider
 * @contractRole canonical
 */
export declare const WebSearchProviderSchema: z.ZodUnion<readonly [z.ZodEnum<{
    BRIGHT_DATA: "BRIGHT_DATA";
    CLORO: "CLORO";
    EXA: "EXA";
    EXA_DEEP: "EXA_DEEP";
    GOOGLE_GROUNDING: "GOOGLE_GROUNDING";
    OXYLABS: "OXYLABS";
    PARALLEL: "PARALLEL";
    SERPAPI: "SERPAPI";
}>, z.ZodString]> & {
    enum: {
        BRIGHT_DATA: "BRIGHT_DATA";
        CLORO: "CLORO";
        EXA: "EXA";
        EXA_DEEP: "EXA_DEEP";
        GOOGLE_GROUNDING: "GOOGLE_GROUNDING";
        OXYLABS: "OXYLABS";
        PARALLEL: "PARALLEL";
        SERPAPI: "SERPAPI";
    };
};
export type WebSearchProvider = z.infer<typeof WebSearchProviderSchema>;
