import { z } from "zod/v4";
/**
 * Basis of a stated round valuation.
 *
 * @openapiSchema ValuationStatedBasis
 * @contractShape valuation.stated-basis
 * @contractRole canonical
 */
export declare const ValuationStatedBasisSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ASSUMED_POST_MONEY: "ASSUMED_POST_MONEY";
    POST_MONEY: "POST_MONEY";
    PRE_MONEY: "PRE_MONEY";
}>, z.ZodString]> & {
    enum: {
        ASSUMED_POST_MONEY: "ASSUMED_POST_MONEY";
        POST_MONEY: "POST_MONEY";
        PRE_MONEY: "PRE_MONEY";
    };
};
export type ValuationStatedBasis = z.infer<typeof ValuationStatedBasisSchema>;
