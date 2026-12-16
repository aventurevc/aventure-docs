// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultUploadIntentSchemaDefinition = z.object({
    /** Exact size of the file in bytes */
    declaredByteCount: z.number().int(),
    /** Existing document that REPLACE adds a version to; omitted for CREATE */
    documentId: z.uuid().nullish(),
    /** Optional SHA-256 of the file as 64 hexadecimal characters */
    expectedSha256Hex: z
        .string()
        .regex(/^[0-9a-fA-F]{64}$/)
        .nullish(),
    /** File name as supplied by the caller */
    filename: z.string().max(255),
    /** Stable UUID for this upload intent; replaying it returns the same reservation */
    idempotencyKey: z.uuid(),
    /** Media type as supplied by the caller */
    mediaType: z.string().max(255),
    /** CREATE starts a document; REPLACE adds a version to documentId */
    operation: z.enum(["CREATE", "REPLACE"]),
    /** SINGLE (default) sends one PUT; MULTIPART sends resumable parts through the parts endpoint and requires a positive declaredByteCount */
    transferMode: z.enum(["SINGLE", "MULTIPART"]).optional(),
});
/**
 * @openapiSchema VaultUploadIntent
 * @contractShape vault.upload-intent
 * @contractRole canonical
 */
export const VaultUploadIntentSchema = VaultUploadIntentSchemaDefinition;
