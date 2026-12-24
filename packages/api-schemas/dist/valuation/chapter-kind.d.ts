import { z } from "zod/v4";
/**
 * What a part of the story covers.
 *
 * @openapiSchema ValuationChapterKind
 * @contractShape valuation.chapter-kind
 * @contractRole canonical
 */
export declare const ValuationChapterKindSchema: z.ZodUnion<readonly [z.ZodEnum<{
    BEFORE_FIRST_VALUATION: "BEFORE_FIRST_VALUATION";
    FALL: "FALL";
    LARGEST_RISE: "LARGEST_RISE";
    LAST_MONTH: "LAST_MONTH";
    LATER_ROUND: "LATER_ROUND";
    RECENT: "RECENT";
    RECOVERY: "RECOVERY";
    RISE: "RISE";
    STOCK_MARKET: "STOCK_MARKET";
    UNRECORDED_YEARS: "UNRECORDED_YEARS";
    WHOLE: "WHOLE";
}>, z.ZodString]> & {
    enum: {
        BEFORE_FIRST_VALUATION: "BEFORE_FIRST_VALUATION";
        FALL: "FALL";
        LARGEST_RISE: "LARGEST_RISE";
        LAST_MONTH: "LAST_MONTH";
        LATER_ROUND: "LATER_ROUND";
        RECENT: "RECENT";
        RECOVERY: "RECOVERY";
        RISE: "RISE";
        STOCK_MARKET: "STOCK_MARKET";
        UNRECORDED_YEARS: "UNRECORDED_YEARS";
        WHOLE: "WHOLE";
    };
};
export type ValuationChapterKind = z.infer<typeof ValuationChapterKindSchema>;
