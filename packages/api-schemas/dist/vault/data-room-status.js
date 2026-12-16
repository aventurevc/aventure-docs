// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultDataRoomStatusSchemaKnownMembers = z.enum(["ACTIVE", "FROZEN", "ARCHIVED"]);
/**
 * Lifecycle status of a Data Room: ACTIVE accepts edits, FROZEN locks content and rules, ARCHIVED retires the room.
 *
 * @openapiSchema VaultDataRoomStatus
 * @contractShape vault.data-room-status
 * @contractRole canonical
 */
export const VaultDataRoomStatusSchema = Object.assign(z.union([VaultDataRoomStatusSchemaKnownMembers, z.string()]), { enum: VaultDataRoomStatusSchemaKnownMembers.enum });
