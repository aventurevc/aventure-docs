import { z } from "zod/v4";
/**
 * Read-only time range computed for targetDateAbsolute research details
 *
 * @openapiSchema ResearchDerivedRange
 * @contractShape research.derived-range
 * @contractRole canonical
 */
export declare const ResearchDerivedRangeSchema: z.ZodObject<{
    asOfDate: z.ZodString;
    bucket: z.ZodEnum<{
        beyondTwoYears: "beyondTwoYears";
        pastDue: "pastDue";
        sixToTwelveMonths: "sixToTwelveMonths";
        threeToSixMonths: "threeToSixMonths";
        twelveToTwentyFourMonths: "twelveToTwentyFourMonths";
        withinThreeMonths: "withinThreeMonths";
    }>;
    monthsFromNow: z.ZodInt;
    targetDate: z.ZodISODateTime;
}, z.core.$strip>;
export interface ResearchDerivedRangeSchemaInput extends z.input<typeof ResearchDerivedRangeSchema> {
}
export type ResearchDerivedRange = z.infer<typeof ResearchDerivedRangeSchema>;
