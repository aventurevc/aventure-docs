// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomGranteeTypeSchemaKnownMembers = z.enum(["MEMBER", "GUEST"]);
/**
 * Whether a room grant targets a workspace member or an external guest email.
 *
 * @openapiSchema VaultRoomGranteeType
 * @contractShape vault.room-grantee-type
 * @contractRole canonical
 */
export const VaultRoomGranteeTypeSchema = Object.assign(z.union([VaultRoomGranteeTypeSchemaKnownMembers, z.string()]), { enum: VaultRoomGranteeTypeSchemaKnownMembers.enum });
