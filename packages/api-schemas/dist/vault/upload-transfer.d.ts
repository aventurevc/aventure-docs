import { z } from "zod/v4";
declare const VaultUploadTransferSchemaDefinition: z.ZodObject<{
    declaredByteCount: z.ZodNumber;
    expiresAt: z.ZodISODateTime;
    transferGeneration: z.ZodInt;
    uploadId: z.ZodUUID;
    url: z.ZodString;
}, z.core.$strip>;
type VaultUploadTransferDefinition = z.infer<typeof VaultUploadTransferSchemaDefinition>;
export interface VaultUploadTransferSchemaInput extends z.input<typeof VaultUploadTransferSchemaDefinition> {
}
/**
 * @openapiSchema VaultUploadTransfer
 * @contractShape vault.upload-transfer
 * @contractRole canonical
 */
export declare const VaultUploadTransferSchema: z.ZodType<VaultUploadTransferDefinition, VaultUploadTransferSchemaInput>;
export type VaultUploadTransfer = z.infer<typeof VaultUploadTransferSchema>;
export {};
