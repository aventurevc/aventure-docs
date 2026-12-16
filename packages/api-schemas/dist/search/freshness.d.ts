import { z } from "zod/v4";
/**
 * auto requires cached evidence for time-sensitive queries or recent calendar dates to be captured inside a bounded UTC freshness window instead of forcing an unconditional refresh. cached permits normal cache reuse without that freshness cutoff. Explicit bypass or refresh always wins.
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
