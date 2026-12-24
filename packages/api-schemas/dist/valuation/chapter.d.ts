import { z } from "zod/v4";
declare const ValuationChapterSchemaDefinition: z.ZodObject<{
    detail: z.ZodString;
    from: z.ZodISODate;
    headline: z.ZodString;
    kind: z.ZodUnion<readonly [z.ZodEnum<{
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
    title: z.ZodString;
    to: z.ZodISODate;
}, z.core.$strip>;
type ValuationChapterDefinition = z.infer<typeof ValuationChapterSchemaDefinition>;
export interface ValuationChapterSchemaInput extends z.input<typeof ValuationChapterSchemaDefinition> {
}
/**
 * One part of the story, with the part of the timeline it is about.
 *
 * @openapiSchema ValuationChapter
 * @contractShape valuation.chapter
 * @contractRole canonical
 */
export declare const ValuationChapterSchema: z.ZodType<ValuationChapterDefinition, ValuationChapterSchemaInput>;
export type ValuationChapter = z.infer<typeof ValuationChapterSchema>;
export {};
