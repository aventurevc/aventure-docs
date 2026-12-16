// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultUploadSchemaDefinition = z.object({
    declaredByteCount: z.number().int(),
    documentId: z.uuid().nullish(),
    expiresAt: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    /** Whether the upload creates a document or adds a version to one */
    operation: z.enum(["CREATE", "REPLACE"]),
    /** Size of every part but the last; present for MULTIPART only */
    partByteCount: z.int().nullish(),
    quarantinedBytes: z.number().int(),
    reservedBytes: z.number().int(),
    retiredAt: z.iso.datetime({ offset: true }).nullish(),
    /** Lifecycle position of one upload reservation */
    state: z.enum(["RESERVED", "RECEIVED", "FINALIZED", "RETIRED", "DISPOSED"]),
    /** How this upload's bytes are transferred */
    transferMode: z.enum(["SINGLE", "MULTIPART"]).optional(),
    vaultId: z.uuid(),
    versionId: z.uuid(),
});
/**
 * @openapiSchema VaultUpload
 * @contractShape vault.upload
 * @contractRole canonical
 */
export const VaultUploadSchema = VaultUploadSchemaDefinition;
