// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultDataRoomItemBatchMutationSchemaDefinition = z.object({
    /** Workspace document UUIDs to assign into the target room folder. */
    documentId: z.array(z.uuid()).max(500).nullish(),
    /** Target Data Room folder UUID; null adds items at room root. */
    folderId: z.uuid().nullish(),
    /** Whether newly added items start hidden from visitors. */
    hidden: z.boolean().optional(),
    /** Workspace Library folder UUIDs whose visible subtree structure and documents are imported. */
    libraryFolderId: z.array(z.uuid()).max(100).nullish(),
});
/**
 * @openapiSchema VaultDataRoomItemBatchMutation
 * @contractShape vault.data-room-item-batch-mutation
 * @contractRole canonical
 */
export const VaultDataRoomItemBatchMutationSchema = VaultDataRoomItemBatchMutationSchemaDefinition;
