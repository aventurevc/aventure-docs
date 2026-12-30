import { z } from "zod/v4";
/**
 * Extensible evidence source contributing to a valuation band.
 *
 * @openapiSchema ValuationEvidenceSourceType
 * @contractShape valuation.evidence-source-type
 * @contractRole canonical
 */
export declare const ValuationEvidenceSourceTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACCELERATOR_TERMS: "ACCELERATOR_TERMS";
    COMPANY_PATH: "COMPANY_PATH";
    CONVERTIBLE_CAP: "CONVERTIBLE_CAP";
    FUND_MARK: "FUND_MARK";
    MODELED_FUNDAMENTAL: "MODELED_FUNDAMENTAL";
    STAKE_FOR_STAGE: "STAKE_FOR_STAGE";
    STATUTORY_ALLOTMENT: "STATUTORY_ALLOTMENT";
}>, z.ZodString]> & {
    enum: {
        ACCELERATOR_TERMS: "ACCELERATOR_TERMS";
        COMPANY_PATH: "COMPANY_PATH";
        CONVERTIBLE_CAP: "CONVERTIBLE_CAP";
        FUND_MARK: "FUND_MARK";
        MODELED_FUNDAMENTAL: "MODELED_FUNDAMENTAL";
        STAKE_FOR_STAGE: "STAKE_FOR_STAGE";
        STATUTORY_ALLOTMENT: "STATUTORY_ALLOTMENT";
    };
};
export type ValuationEvidenceSourceType = z.infer<typeof ValuationEvidenceSourceTypeSchema>;
