import { z } from "zod/v4";
/**
 * Fundraise data confidence label
 *
 * @openapiSchema FundraiseDataConfidence
 * @contractShape fundraise.data-confidence
 * @contractRole canonical
 */
export declare const FundraiseDataConfidenceSchema: z.ZodEnum<{
    High: "High";
    Low: "Low";
    Medium: "Medium";
    Verified: "Verified";
}>;
export type FundraiseDataConfidence = z.infer<typeof FundraiseDataConfidenceSchema>;
