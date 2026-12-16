import { z } from "zod/v4";
declare const VaultRoomPermissionRuleSchemaDefinition: z.ZodObject<{
    canDownload: z.ZodBoolean;
    canPrint: z.ZodBoolean;
    canView: z.ZodBoolean;
    targetId: z.ZodUUID;
    targetType: z.ZodUnion<readonly [z.ZodEnum<{
        DOCUMENT: "DOCUMENT";
        FOLDER: "FOLDER";
        ROOM: "ROOM";
    }>, z.ZodString]> & {
        enum: {
            DOCUMENT: "DOCUMENT";
            FOLDER: "FOLDER";
            ROOM: "ROOM";
        };
    };
    visitorGroupId: z.ZodUUID;
    watermarkOverride: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type VaultRoomPermissionRuleDefinition = z.infer<typeof VaultRoomPermissionRuleSchemaDefinition>;
export interface VaultRoomPermissionRuleSchemaInput extends z.input<typeof VaultRoomPermissionRuleSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomPermissionRule
 * @contractShape vault.room-permission-rule
 * @contractRole canonical
 */
export declare const VaultRoomPermissionRuleSchema: z.ZodType<VaultRoomPermissionRuleDefinition, VaultRoomPermissionRuleSchemaInput>;
export type VaultRoomPermissionRule = z.infer<typeof VaultRoomPermissionRuleSchema>;
export {};
