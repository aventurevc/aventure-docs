import { z } from "zod/v4";
/**
 * Extractor confidence rating for a candidate value.
 *
 * @openapiSchema VaultTableExtractionConfidence
 * @contractShape vault.table-extraction-confidence
 * @contractRole canonical
 */
export declare const VaultTableExtractionConfidenceSchema: z.ZodUnion<readonly [z.ZodEnum<{
    HIGH: "HIGH";
    LOW: "LOW";
    MEDIUM: "MEDIUM";
}>, z.ZodString]> & {
    enum: {
        HIGH: "HIGH";
        LOW: "LOW";
        MEDIUM: "MEDIUM";
    };
};
export type VaultTableExtractionConfidence = z.infer<typeof VaultTableExtractionConfidenceSchema>;
