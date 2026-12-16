import { z } from "zod/v4";
declare const VaultDocumentProcessingSchemaDefinition: z.ZodObject<{
    completedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    createdAt: z.ZodISODateTime;
    documentId: z.ZodUUID;
    errorCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    errorDetail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    generation: z.ZodInt;
    jobId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    policyRevision: z.ZodInt;
    processingOutcome: z.ZodEnum<{
        FAILED: "FAILED";
        PENDING: "PENDING";
        SUCCEEDED: "SUCCEEDED";
        UNSUPPORTED: "UNSUPPORTED";
    }>;
    retryable: z.ZodBoolean;
    scanOutcome: z.ZodEnum<{
        CLEAN: "CLEAN";
        FAILED: "FAILED";
        INFECTED: "INFECTED";
        PENDING: "PENDING";
        UNAVAILABLE: "UNAVAILABLE";
    }>;
    scanValidUntil: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    versionId: z.ZodUUID;
}, z.core.$strip>;
type VaultDocumentProcessingDefinition = z.infer<typeof VaultDocumentProcessingSchemaDefinition>;
export interface VaultDocumentProcessingSchemaInput extends z.input<typeof VaultDocumentProcessingSchemaDefinition> {
}
/**
 * @openapiSchema VaultDocumentProcessing
 * @contractShape vault.document-processing
 * @contractRole canonical
 */
export declare const VaultDocumentProcessingSchema: z.ZodType<VaultDocumentProcessingDefinition, VaultDocumentProcessingSchemaInput>;
export type VaultDocumentProcessing = z.infer<typeof VaultDocumentProcessingSchema>;
export {};
