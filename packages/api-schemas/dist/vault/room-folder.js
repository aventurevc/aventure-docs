// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultFolderSchema } from "./folder.js";
const VaultRoomFolderSchemaDefinition = z.object({
    folder: VaultFolderSchema,
    indexLabel: z.string().nullish(),
    roomId: z.uuid(),
});
/**
 * @openapiSchema VaultRoomFolder
 * @contractShape vault.room-folder
 * @contractRole canonical
 */
export const VaultRoomFolderSchema = VaultRoomFolderSchemaDefinition;
