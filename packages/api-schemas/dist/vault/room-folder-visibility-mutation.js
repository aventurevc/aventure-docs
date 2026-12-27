// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomFolderVisibilityMutationSchemaDefinition = z.object({
    /** UUIDs of Data Room folders to hide or show. Supply at least one. */
    folderId: z.array(z.uuid()).max(500),
    /** Target hidden state for the named room folders. */
    hidden: z.boolean(),
});
/**
 * @openapiSchema VaultRoomFolderVisibilityMutation
 * @contractShape vault.room-folder-visibility-mutation
 * @contractRole canonical
 */
export const VaultRoomFolderVisibilityMutationSchema = VaultRoomFolderVisibilityMutationSchemaDefinition;
