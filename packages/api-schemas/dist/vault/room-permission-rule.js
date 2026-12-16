// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultRoomPermissionTargetTypeSchema } from "./room-permission-target-type.js";
const VaultRoomPermissionRuleSchemaDefinition = z.object({
    canDownload: z.boolean(),
    canPrint: z.boolean(),
    canView: z.boolean(),
    targetId: z.uuid(),
    targetType: VaultRoomPermissionTargetTypeSchema,
    visitorGroupId: z.uuid(),
    watermarkOverride: z.boolean().nullish(),
});
/**
 * @openapiSchema VaultRoomPermissionRule
 * @contractShape vault.room-permission-rule
 * @contractRole canonical
 */
export const VaultRoomPermissionRuleSchema = VaultRoomPermissionRuleSchemaDefinition;
