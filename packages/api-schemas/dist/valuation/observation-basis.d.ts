import { z } from "zod/v4";
/**
 * Valuation measurement basis on a unified observation.
 *
 * @openapiSchema ValuationObservationBasis
 * @contractShape valuation.observation-basis
 * @contractRole canonical
 */
export declare const ValuationObservationBasisSchema: z.ZodUnion<readonly [z.ZodEnum<{
    MARKET_CAP: "MARKET_CAP";
    POST_MONEY: "POST_MONEY";
    PRE_MONEY: "PRE_MONEY";
    PROSPECTUS_IMPLIED_MARKET_CAP: "PROSPECTUS_IMPLIED_MARKET_CAP";
    REPORTED_ASSUMED_POST: "REPORTED_ASSUMED_POST";
    VALUATION_CAP: "VALUATION_CAP";
}>, z.ZodString]> & {
    enum: {
        MARKET_CAP: "MARKET_CAP";
        POST_MONEY: "POST_MONEY";
        PRE_MONEY: "PRE_MONEY";
        PROSPECTUS_IMPLIED_MARKET_CAP: "PROSPECTUS_IMPLIED_MARKET_CAP";
        REPORTED_ASSUMED_POST: "REPORTED_ASSUMED_POST";
        VALUATION_CAP: "VALUATION_CAP";
    };
};
export type ValuationObservationBasis = z.infer<typeof ValuationObservationBasisSchema>;
