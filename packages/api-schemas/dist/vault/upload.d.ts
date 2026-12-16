import { z } from "zod/v4";
declare const VaultUploadSchemaDefinition: z.ZodObject<{
    declaredByteCount: z.ZodNumber;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    expiresAt: z.ZodISODateTime;
    id: z.ZodUUID;
    operation: z.ZodEnum<{
        CREATE: "CREATE";
        REPLACE: "REPLACE";
    }>;
    partByteCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    quarantinedBytes: z.ZodNumber;
    reservedBytes: z.ZodNumber;
    retiredAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    state: z.ZodEnum<{
        DISPOSED: "DISPOSED";
        FINALIZED: "FINALIZED";
        RECEIVED: "RECEIVED";
        RESERVED: "RESERVED";
        RETIRED: "RETIRED";
    }>;
    transferMode: z.ZodOptional<z.ZodEnum<{
        MULTIPART: "MULTIPART";
        SINGLE: "SINGLE";
    }>>;
    vaultId: z.ZodUUID;
    versionId: z.ZodUUID;
}, z.core.$strip>;
type VaultUploadDefinition = z.infer<typeof VaultUploadSchemaDefinition>;
export interface VaultUploadSchemaInput extends z.input<typeof VaultUploadSchemaDefinition> {
}
/**
 * @openapiSchema VaultUpload
 * @contractShape vault.upload
 * @contractRole canonical
 */
export declare const VaultUploadSchema: z.ZodType<VaultUploadDefinition, VaultUploadSchemaInput>;
export type VaultUpload = z.infer<typeof VaultUploadSchema>;
export {};
