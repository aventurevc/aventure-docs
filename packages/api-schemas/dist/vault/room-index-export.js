// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultDataRoomStatusSchema } from "./data-room-status.js";
import { VaultRoomIndexEntrySchema } from "./room-index-entry.js";
import { VaultRoomIndexNumberingModeSchema } from "./room-index-numbering-mode.js";
const VaultRoomIndexExportSchemaDefinition = z.object({
    entry: z.array(VaultRoomIndexEntrySchema),
    generatedAt: z.iso.datetime({ offset: true }),
    indexNumberingMode: VaultRoomIndexNumberingModeSchema,
    roomId: z.uuid(),
    roomName: z.string(),
    status: VaultDataRoomStatusSchema,
    vaultId: z.uuid(),
});
/**
 * @openapiSchema VaultRoomIndexExport
 * @contractShape vault.room-index-export
 * @contractRole canonical
 */
export const VaultRoomIndexExportSchema = VaultRoomIndexExportSchemaDefinition;
