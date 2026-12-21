// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultRoomPermissionTargetTypeSchema } from "./room-permission-target-type.js";
const VaultRoomEffectivePermissionSchemaDefinition = z.object({
    canDownload: z.boolean(),
    canPrint: z.boolean(),
    canView: z.boolean(),
    inheritedFromId: z.uuid().nullish(),
    inheritedFromType: VaultRoomPermissionTargetTypeSchema.nullish(),
    roomId: z.uuid(),
    targetId: z.uuid(),
    targetType: VaultRoomPermissionTargetTypeSchema,
    visitorGroupId: z.uuid(),
    watermarkOverride: z.boolean().nullish(),
});
/**
 * @openapiSchema VaultRoomEffectivePermission
 * @contractShape vault.room-effective-permission
 * @contractRole canonical
 */
export const VaultRoomEffectivePermissionSchema = VaultRoomEffectivePermissionSchemaDefinition;
