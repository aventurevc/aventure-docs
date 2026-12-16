// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultDataRoomEntrySchemaDefinition = z.object({
    addedByUserId: z.uuid(),
    createdAt: z.iso.datetime({ offset: true }),
    /** True when the source document is marked hidden in the Library. */
    documentHidden: z.boolean().nullish(),
    documentId: z.uuid(),
    documentName: z.string(),
    /** External HTTP(S) URL when the source document is a web-link item; absent for uploaded files. */
    externalUrl: z.string().nullish(),
    folderId: z.uuid().nullish(),
    hidden: z.boolean(),
    id: z.uuid(),
    indexLabel: z.string().nullish(),
    roomId: z.uuid(),
    sortOrder: z.int(),
    updatedAt: z.iso.datetime({ offset: true }),
    vaultId: z.uuid(),
});
/**
 * @openapiSchema VaultDataRoomEntry
 * @contractShape vault.data-room-entry
 * @contractRole canonical
 */
export const VaultDataRoomEntrySchema = VaultDataRoomEntrySchemaDefinition;
