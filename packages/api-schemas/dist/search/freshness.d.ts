import { z } from "zod/v4";
/**
 * auto refreshes relative/current queries and explicit dates from the last 90 days through tomorrow, using UTC. cached permits normal cache reuse for those queries. Explicit bypass or refresh always wins.
 *
 * @openapiSchema SearchFreshness
 * @contractShape search.freshness
 * @contractRole canonical
 */
export declare const SearchFreshnessSchema: z.ZodEnum<{
    auto: "auto";
    cached: "cached";
}>;
export type SearchFreshness = z.infer<typeof SearchFreshnessSchema>;
