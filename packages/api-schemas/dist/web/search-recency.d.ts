import { z } from "zod/v4";
/**
 * Result recency window: the past day, week, month, or year.
 *
 * @openapiSchema WebSearchRecency
 * @contractShape web.search-recency
 * @contractRole canonical
 */
export declare const WebSearchRecencySchema: z.ZodEnum<{
    DAY: "DAY";
    MONTH: "MONTH";
    WEEK: "WEEK";
    YEAR: "YEAR";
}>;
export type WebSearchRecency = z.infer<typeof WebSearchRecencySchema>;
