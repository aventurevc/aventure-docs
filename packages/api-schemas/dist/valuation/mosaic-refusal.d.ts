import { z } from "zod/v4";
/**
 * Why a round has no estimated valuation.
 *
 * @openapiSchema ValuationMosaicRefusal
 * @contractShape valuation.mosaic-refusal
 * @contractRole canonical
 */
export declare const ValuationMosaicRefusalSchema: z.ZodUnion<readonly [z.ZodEnum<{
    FUTURE_DATE: "FUTURE_DATE";
    MISSING_DATE: "MISSING_DATE";
    NOT_A_PRICED_EQUITY_ROUND: "NOT_A_PRICED_EQUITY_ROUND";
    NO_AMOUNT_OR_NEIGHBOR: "NO_AMOUNT_OR_NEIGHBOR";
    NO_SUPPORTED_EVIDENCE: "NO_SUPPORTED_EVIDENCE";
    RANGE_TOO_WIDE: "RANGE_TOO_WIDE";
    UNSUPPORTED_CURRENCY: "UNSUPPORTED_CURRENCY";
}>, z.ZodString]> & {
    enum: {
        FUTURE_DATE: "FUTURE_DATE";
        MISSING_DATE: "MISSING_DATE";
        NOT_A_PRICED_EQUITY_ROUND: "NOT_A_PRICED_EQUITY_ROUND";
        NO_AMOUNT_OR_NEIGHBOR: "NO_AMOUNT_OR_NEIGHBOR";
        NO_SUPPORTED_EVIDENCE: "NO_SUPPORTED_EVIDENCE";
        RANGE_TOO_WIDE: "RANGE_TOO_WIDE";
        UNSUPPORTED_CURRENCY: "UNSUPPORTED_CURRENCY";
    };
};
export type ValuationMosaicRefusal = z.infer<typeof ValuationMosaicRefusalSchema>;
