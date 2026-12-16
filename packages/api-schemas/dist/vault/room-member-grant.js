// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultRoomGranteeTypeSchema } from "./room-grantee-type.js";
import { VaultRoomRoleSchema } from "./room-role.js";
const VaultRoomMemberGrantSchemaDefinition = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    grantedByUserId: z.uuid(),
    granteeType: VaultRoomGranteeTypeSchema,
    guestEmail: z.string().nullish(),
    id: z.uuid(),
    revokedAt: z.iso.datetime({ offset: true }).nullish(),
    role: VaultRoomRoleSchema,
    roomId: z.uuid(),
    userId: z.uuid().nullish(),
    vaultId: z.uuid(),
});
/**
 * @openapiSchema VaultRoomMemberGrant
 * @contractShape vault.room-member-grant
 * @contractRole canonical
 */
export const VaultRoomMemberGrantSchema = VaultRoomMemberGrantSchemaDefinition;
