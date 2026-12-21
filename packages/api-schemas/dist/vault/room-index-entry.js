// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultDocumentEmbeddingStatusSchema } from "./document-embedding-status.js";
import { VaultRoomIndexEntryTypeSchema } from "./room-index-entry-type.js";
const VaultRoomIndexEntrySchemaDefinition = z.object({
    /** Effective download permission when resolved for a share visitor. */
    canDownload: z.boolean().nullish(),
    /** Effective print permission when resolved for a share visitor. */
    canPrint: z.boolean().nullish(),
    createdAt: z.iso.datetime({ offset: true }),
    depth: z.int(),
    /** True when the source document is marked hidden in the Library. */
    documentHidden: z.boolean().nullish(),
    documentId: z.uuid().nullish(),
    downloadOnly: z.boolean().nullish(),
    /** Indexing state for authenticated JSON exports; absent for folders and other surfaces. */
    embeddingStatus: VaultDocumentEmbeddingStatusSchema.nullish(),
    entryType: VaultRoomIndexEntryTypeSchema,
    /** External HTTP(S) URL when the document entry is a web-link item; absent for folders and uploaded files. */
    externalUrl: z.string().nullish(),
    hidden: z.boolean(),
    id: z.uuid(),
    indexLabel: z.string().nullish(),
    name: z.string(),
    parentFolderId: z.uuid().nullish(),
    /** Whether the document has an active publication. The member index also requires a visible Library folder path. Not applicable to folders. */
    published: z.boolean().nullish(),
    /** True for visible, unrestricted files in the member index whose published format supports signing. Draft creation verifies the PDF, including any Office conversion. */
    signable: z.boolean().nullish(),
    sortOrder: z.int(),
    updatedAt: z.iso.datetime({ offset: true }),
    /** Explicit watermark override when resolved for a share visitor. */
    watermarkOverride: z.boolean().nullish(),
});
/**
 * @openapiSchema VaultRoomIndexEntry
 * @contractShape vault.room-index-entry
 * @contractRole canonical
 */
export const VaultRoomIndexEntrySchema = VaultRoomIndexEntrySchemaDefinition;
