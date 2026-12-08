import { z } from "zod/v4";
/**
 * Confidence tier for this data point.
 *
 * @openapiSchema EntityValuationDataConfidence
 * @contractShape entity.valuation-data-confidence
 * @contractRole canonical
 */
export declare const EntityValuationDataConfidenceSchema: z.ZodEnum<{
    high: "high";
    low: "low";
    medium: "medium";
}>;
export type EntityValuationDataConfidence = z.infer<typeof EntityValuationDataConfidenceSchema>;
