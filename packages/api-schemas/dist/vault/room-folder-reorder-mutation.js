// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomFolderReorderMutationSchemaDefinition = z.object({
    /** Ordered room folder UUIDs within the target parent. */
    folderId: z.array(z.uuid()).max(500),
    /** Parent room folder UUID, or null for root-level room folders. */
    parentFolderId: z.uuid().nullish(),
});
/**
 * @openapiSchema VaultRoomFolderReorderMutation
 * @contractShape vault.room-folder-reorder-mutation
 * @contractRole canonical
 */
export const VaultRoomFolderReorderMutationSchema = VaultRoomFolderReorderMutationSchemaDefinition;
