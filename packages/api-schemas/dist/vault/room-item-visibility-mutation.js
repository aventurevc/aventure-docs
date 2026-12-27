// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomItemVisibilityMutationSchemaDefinition = z.object({
    /** Target hidden state for the named Data Room items. */
    hidden: z.boolean(),
    /** UUIDs of Data Room items to hide or show. Supply at least one. */
    itemId: z.array(z.uuid()).max(500),
});
/**
 * @openapiSchema VaultRoomItemVisibilityMutation
 * @contractShape vault.room-item-visibility-mutation
 * @contractRole canonical
 */
export const VaultRoomItemVisibilityMutationSchema = VaultRoomItemVisibilityMutationSchemaDefinition;
