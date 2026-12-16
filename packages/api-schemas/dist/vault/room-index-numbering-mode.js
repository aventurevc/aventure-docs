// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomIndexNumberingModeSchemaKnownMembers = z.enum(["HIERARCHICAL", "FLAT", "NONE"]);
/**
 * How room index labels are computed across folders and documents.
 *
 * @openapiSchema VaultRoomIndexNumberingMode
 * @contractShape vault.room-index-numbering-mode
 * @contractRole canonical
 */
export const VaultRoomIndexNumberingModeSchema = Object.assign(z.union([VaultRoomIndexNumberingModeSchemaKnownMembers, z.string()]), { enum: VaultRoomIndexNumberingModeSchemaKnownMembers.enum });
