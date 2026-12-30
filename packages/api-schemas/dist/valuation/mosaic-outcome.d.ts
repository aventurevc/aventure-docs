import { z } from "zod/v4";
/**
 * Whether a round's valuation is stated, estimated, or not estimated.
 *
 * @openapiSchema ValuationMosaicOutcome
 * @contractShape valuation.mosaic-outcome
 * @contractRole canonical
 */
export declare const ValuationMosaicOutcomeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ESTIMATED: "ESTIMATED";
    NOT_ESTIMATED: "NOT_ESTIMATED";
    STATED: "STATED";
}>, z.ZodString]> & {
    enum: {
        ESTIMATED: "ESTIMATED";
        NOT_ESTIMATED: "NOT_ESTIMATED";
        STATED: "STATED";
    };
};
export type ValuationMosaicOutcome = z.infer<typeof ValuationMosaicOutcomeSchema>;
