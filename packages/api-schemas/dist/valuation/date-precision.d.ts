import { z } from "zod/v4";
/**
 * Calendar precision of a round's date.
 *
 * @openapiSchema ValuationDatePrecision
 * @contractShape valuation.date-precision
 * @contractRole canonical
 */
export declare const ValuationDatePrecisionSchema: z.ZodUnion<readonly [z.ZodEnum<{
    DAY: "DAY";
    MONTH: "MONTH";
    YEAR: "YEAR";
}>, z.ZodString]> & {
    enum: {
        DAY: "DAY";
        MONTH: "MONTH";
        YEAR: "YEAR";
    };
};
export type ValuationDatePrecision = z.infer<typeof ValuationDatePrecisionSchema>;
