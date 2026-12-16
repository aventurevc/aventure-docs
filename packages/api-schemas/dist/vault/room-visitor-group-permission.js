// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultRoomPermissionTargetTypeSchema } from "./room-permission-target-type.js";
import { VaultRoomRoleSchema } from "./room-role.js";
const VaultRoomVisitorGroupPermissionSchemaDefinition = z.object({
    /** Caller's resolved role inside this Data Room when known. */
    callerRole: VaultRoomRoleSchema.nullish(),
    canDownload: z.boolean(),
    canPrint: z.boolean(),
    canView: z.boolean(),
    createdAt: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    roomId: z.uuid(),
    targetId: z.uuid(),
    targetType: VaultRoomPermissionTargetTypeSchema,
    updatedAt: z.iso.datetime({ offset: true }),
    vaultId: z.uuid(),
    visitorGroupId: z.uuid(),
    watermarkOverride: z.boolean().nullish(),
});
/**
 * @openapiSchema VaultRoomVisitorGroupPermission
 * @contractShape vault.room-visitor-group-permission
 * @contractRole canonical
 */
export const VaultRoomVisitorGroupPermissionSchema = VaultRoomVisitorGroupPermissionSchemaDefinition;
