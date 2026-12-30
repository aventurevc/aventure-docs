import { z } from "zod/v4";
/**
 * Whether a round's amount reflects primary proceeds or the announced total.
 *
 * @openapiSchema ValuationAmountBasis
 * @contractShape valuation.amount-basis
 * @contractRole canonical
 */
export declare const ValuationAmountBasisSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ANNOUNCED: "ANNOUNCED";
    PRIMARY: "PRIMARY";
}>, z.ZodString]> & {
    enum: {
        ANNOUNCED: "ANNOUNCED";
        PRIMARY: "PRIMARY";
    };
};
export type ValuationAmountBasis = z.infer<typeof ValuationAmountBasisSchema>;
