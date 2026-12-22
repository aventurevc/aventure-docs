import { z } from "zod/v4";
/**
 * Percentiles of the ownership share sold in comparable funding rounds.
 *
 * @openapiSchema ValuationStakeEvidence
 * @contractShape valuation.stake-evidence
 * @contractRole canonical
 */
export declare const ValuationStakeEvidenceSchema: z.ZodObject<{
    stage: z.ZodEnum<{
        angel: "angel";
        preseed: "preseed";
        sA: "sA";
        sB: "sB";
        sC: "sC";
        sD: "sD";
        sE: "sE";
        "sF+": "sF+";
        seed: "seed";
    }>;
    stakeP10: z.ZodNumber;
    stakeP50: z.ZodNumber;
    stakeP90: z.ZodNumber;
}, z.core.$strip>;
export interface ValuationStakeEvidenceSchemaInput extends z.input<typeof ValuationStakeEvidenceSchema> {
}
export type ValuationStakeEvidence = z.infer<typeof ValuationStakeEvidenceSchema>;
