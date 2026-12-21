// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultRoomItemOrderSchema } from "./room-item-order.js";
const VaultRoomItemReorderMutationSchemaDefinition = z.object({
    /** Item placements to update in one transaction */
    item: z.array(VaultRoomItemOrderSchema).max(500),
});
/**
 * @openapiSchema VaultRoomItemReorderMutation
 * @contractShape vault.room-item-reorder-mutation
 * @contractRole canonical
 */
export const VaultRoomItemReorderMutationSchema = VaultRoomItemReorderMutationSchemaDefinition;
