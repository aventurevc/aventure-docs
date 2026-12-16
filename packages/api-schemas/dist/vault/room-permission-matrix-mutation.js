// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultRoomPermissionRuleSchema } from "./room-permission-rule.js";
import { VaultRoomPermissionTargetTypeSchema } from "./room-permission-target-type.js";
const VaultRoomPermissionMatrixMutationSchemaDefinition = z.object({
    /** Set true to replace stored rules in the selected scope, or the entire room if unscoped. When omitted or false, upserts only the submitted rules. */
    replaceAll: z.boolean().nullish(),
    /** Visitor-group permission rules to store */
    rule: z.array(VaultRoomPermissionRuleSchema).max(500),
    /** Optional target UUID paired with targetType */
    targetId: z.uuid().nullish(),
    /** Optional target scope type when replacing rules for one target */
    targetType: VaultRoomPermissionTargetTypeSchema.nullish(),
    /** Optional visitor group scope; limits replacement to that group */
    visitorGroupId: z.uuid().nullish(),
});
/**
 * @openapiSchema VaultRoomPermissionMatrixMutation
 * @contractShape vault.room-permission-matrix-mutation
 * @contractRole canonical
 */
export const VaultRoomPermissionMatrixMutationSchema = VaultRoomPermissionMatrixMutationSchemaDefinition;
