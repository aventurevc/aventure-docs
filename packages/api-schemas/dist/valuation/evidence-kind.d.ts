import { z } from "zod/v4";
/**
 * Model method that produced a piece of valuation evidence.
 *
 * @openapiSchema ValuationEvidenceKind
 * @contractShape valuation.evidence-kind
 * @contractRole canonical
 */
export declare const ValuationEvidenceKindSchema: z.ZodUnion<readonly [z.ZodEnum<{
    COMPANY_PATH: "COMPANY_PATH";
    STAKE_FOR_STAGE: "STAKE_FOR_STAGE";
}>, z.ZodString]> & {
    enum: {
        COMPANY_PATH: "COMPANY_PATH";
        STAKE_FOR_STAGE: "STAKE_FOR_STAGE";
    };
};
export type ValuationEvidenceKind = z.infer<typeof ValuationEvidenceKindSchema>;
