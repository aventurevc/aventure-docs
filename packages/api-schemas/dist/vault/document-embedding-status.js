// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultDocumentEmbeddingStatusSchemaKnownMembers = z.enum([
    "INDEXED",
    "IN_PROGRESS",
    "EXCLUDED",
    "FAILED",
    "UNKNOWN",
]);
/**
 * Search indexing state of a document's active published version.
 *
 * @openapiSchema VaultDocumentEmbeddingStatus
 * @contractShape vault.document-embedding-status
 * @contractRole canonical
 */
export const VaultDocumentEmbeddingStatusSchema = Object.assign(z.union([VaultDocumentEmbeddingStatusSchemaKnownMembers, z.string()]), { enum: VaultDocumentEmbeddingStatusSchemaKnownMembers.enum });
