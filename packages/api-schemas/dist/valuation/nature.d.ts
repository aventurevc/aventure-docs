import { z } from "zod/v4";
/**
 * Whether a valuation was reported, priced by public markets, or estimated.
 *
 * @openapiSchema ValuationNature
 * @contractShape valuation.nature
 * @contractRole canonical
 */
export declare const ValuationNatureSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ESTIMATED: "ESTIMATED";
    MARKET: "MARKET";
    REPORTED: "REPORTED";
}>, z.ZodString]> & {
    enum: {
        ESTIMATED: "ESTIMATED";
        MARKET: "MARKET";
        REPORTED: "REPORTED";
    };
};
export type ValuationNature = z.infer<typeof ValuationNatureSchema>;
