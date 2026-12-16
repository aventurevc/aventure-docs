// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultDataRoomItemMutationSchemaDefinition = z.object({
    /** Workspace document UUID to assign to the Data Room */
    documentId: z.uuid().nullish(),
    /** Room folder UUID; null assigns the item to the room root */
    folderId: z.uuid().nullish(),
    /** Whether the item is hidden from visitors */
    hidden: z.boolean().nullish(),
    /** Non-negative display sort order; appends when omitted */
    sortOrder: z.int().nullish(),
});
/**
 * @openapiSchema VaultDataRoomItemMutation
 * @contractShape vault.data-room-item-mutation
 * @contractRole canonical
 */
export const VaultDataRoomItemMutationSchema = VaultDataRoomItemMutationSchemaDefinition;
