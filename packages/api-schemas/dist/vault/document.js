// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultDocumentEmbeddingStatusSchema } from "./document-embedding-status.js";
const VaultDocumentSchemaDefinition = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    /** Whether the document may be downloaded but never previewed */
    downloadOnly: z.boolean().optional(),
    /** AI indexing state of the active published version; returned only by the single-document read. */
    embeddingStatus: VaultDocumentEmbeddingStatusSchema.nullish(),
    /** External HTTP(S) URL for a web-link library item; absent for uploaded file documents. */
    externalUrl: z.string().nullish(),
    /** Library folder that holds the document; absent at the library root */
    folderId: z.uuid().nullish(),
    /** Whether the document is hidden from the main library listing */
    hidden: z.boolean().optional(),
    id: z.uuid(),
    /** Document name shown in the workspace library */
    name: z.string(),
    /** Whether the document has an active publication, regardless of AI indexing state. */
    published: z.boolean().optional(),
    requiredSigningId: z.array(z.uuid()).optional(),
    /** Workspace that holds the document */
    vaultId: z.uuid(),
});
/**
 * @openapiSchema VaultDocument
 * @contractShape vault.document
 * @contractRole canonical
 */
export const VaultDocumentSchema = VaultDocumentSchemaDefinition;
