// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomRoleSchemaKnownMembers = z.enum(["ADMIN", "MANAGER", "MEMBER", "EDITOR", "VIEWER"]);
/**
 * Role granted within one Data Room; guests are restricted to MEMBER, EDITOR, or VIEWER.
 *
 * @openapiSchema VaultRoomRole
 * @contractShape vault.room-role
 * @contractRole canonical
 */
export const VaultRoomRoleSchema = Object.assign(z.union([VaultRoomRoleSchemaKnownMembers, z.string()]), { enum: VaultRoomRoleSchemaKnownMembers.enum });
