// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultUploadTransferSchemaDefinition = z.object({
    declaredByteCount: z.number().int(),
    expiresAt: z.iso.datetime({ offset: true }),
    transferGeneration: z.int(),
    uploadId: z.uuid(),
    url: z.string(),
});
/**
 * @openapiSchema VaultUploadTransfer
 * @contractShape vault.upload-transfer
 * @contractRole canonical
 */
export const VaultUploadTransferSchema = VaultUploadTransferSchemaDefinition;
