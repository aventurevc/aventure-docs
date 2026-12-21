// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomItemOrderSchemaDefinition = z.object({
    folderId: z.uuid().nullish(),
    itemId: z.uuid(),
    sortOrder: z.int(),
});
/**
 * @openapiSchema VaultRoomItemOrder
 * @contractShape vault.room-item-order
 * @contractRole canonical
 */
export const VaultRoomItemOrderSchema = VaultRoomItemOrderSchemaDefinition;
