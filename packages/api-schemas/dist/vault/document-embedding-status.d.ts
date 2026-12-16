import { z } from "zod/v4";
/**
 * Search indexing state of a document's active published version.
 *
 * @openapiSchema VaultDocumentEmbeddingStatus
 * @contractShape vault.document-embedding-status
 * @contractRole canonical
 */
export declare const VaultDocumentEmbeddingStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    EXCLUDED: "EXCLUDED";
    FAILED: "FAILED";
    INDEXED: "INDEXED";
    IN_PROGRESS: "IN_PROGRESS";
    UNKNOWN: "UNKNOWN";
}>, z.ZodString]> & {
    enum: {
        EXCLUDED: "EXCLUDED";
        FAILED: "FAILED";
        INDEXED: "INDEXED";
        IN_PROGRESS: "IN_PROGRESS";
        UNKNOWN: "UNKNOWN";
    };
};
export type VaultDocumentEmbeddingStatus = z.infer<typeof VaultDocumentEmbeddingStatusSchema>;
