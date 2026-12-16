// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomPermissionTargetTypeSchemaKnownMembers = z.enum(["ROOM", "FOLDER", "DOCUMENT"]);
/**
 * Scope level of a visitor-group permission rule inside a Data Room.
 *
 * @openapiSchema VaultRoomPermissionTargetType
 * @contractShape vault.room-permission-target-type
 * @contractRole canonical
 */
export const VaultRoomPermissionTargetTypeSchema = Object.assign(z.union([VaultRoomPermissionTargetTypeSchemaKnownMembers, z.string()]), { enum: VaultRoomPermissionTargetTypeSchemaKnownMembers.enum });
