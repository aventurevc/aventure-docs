// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultRoomGranteeTypeSchema } from "./room-grantee-type.js";
import { VaultRoomRoleSchema } from "./room-role.js";
const VaultRoomMemberGrantMutationSchemaDefinition = z.object({
    /** MEMBER for workspace member userId, GUEST for guestEmail */
    granteeType: VaultRoomGranteeTypeSchema.nullish(),
    /** Guest email address when granteeType is GUEST */
    guestEmail: z.email().max(320).nullish(),
    /** Room role granted to the recipient */
    role: VaultRoomRoleSchema.nullish(),
    /** Workspace member app user UUID when granteeType is MEMBER */
    userId: z.uuid().nullish(),
});
/**
 * @openapiSchema VaultRoomMemberGrantMutation
 * @contractShape vault.room-member-grant-mutation
 * @contractRole canonical
 */
export const VaultRoomMemberGrantMutationSchema = VaultRoomMemberGrantMutationSchemaDefinition;
