import { z } from "zod/v4";
declare const VaultUploadIntentSchemaDefinition: z.ZodObject<{
    declaredByteCount: z.ZodNumber;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    expectedSha256Hex: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    filename: z.ZodString;
    idempotencyKey: z.ZodUUID;
    mediaType: z.ZodString;
    operation: z.ZodEnum<{
        CREATE: "CREATE";
        REPLACE: "REPLACE";
    }>;
    transferMode: z.ZodOptional<z.ZodEnum<{
        MULTIPART: "MULTIPART";
        SINGLE: "SINGLE";
    }>>;
}, z.core.$strip>;
type VaultUploadIntentDefinition = z.infer<typeof VaultUploadIntentSchemaDefinition>;
export interface VaultUploadIntentSchemaInput extends z.input<typeof VaultUploadIntentSchemaDefinition> {
}
/**
 * @openapiSchema VaultUploadIntent
 * @contractShape vault.upload-intent
 * @contractRole canonical
 */
export declare const VaultUploadIntentSchema: z.ZodType<VaultUploadIntentDefinition, VaultUploadIntentSchemaInput>;
export type VaultUploadIntent = z.infer<typeof VaultUploadIntentSchema>;
export {};
