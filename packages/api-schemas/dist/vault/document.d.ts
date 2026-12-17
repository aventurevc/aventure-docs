import { z } from "zod/v4";
declare const VaultDocumentSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    downloadOnly: z.ZodOptional<z.ZodBoolean>;
    embeddingStatus: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>;
    externalUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    id: z.ZodUUID;
    name: z.ZodString;
    published: z.ZodOptional<z.ZodBoolean>;
    requiredSigningId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    vaultId: z.ZodUUID;
}, z.core.$strip>;
type VaultDocumentDefinition = z.infer<typeof VaultDocumentSchemaDefinition>;
export interface VaultDocumentSchemaInput extends z.input<typeof VaultDocumentSchemaDefinition> {
}
/**
 * @openapiSchema VaultDocument
 * @contractShape vault.document
 * @contractRole canonical
 */
export declare const VaultDocumentSchema: z.ZodType<VaultDocumentDefinition, VaultDocumentSchemaInput>;
export type VaultDocument = z.infer<typeof VaultDocumentSchema>;
export {};
