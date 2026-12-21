import { z } from "zod/v4";
declare const VaultRoomEffectivePermissionSchemaDefinition: z.ZodObject<{
    canDownload: z.ZodBoolean;
    canPrint: z.ZodBoolean;
    canView: z.ZodBoolean;
    inheritedFromId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    inheritedFromType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        DOCUMENT: "DOCUMENT";
        FOLDER: "FOLDER";
        ROOM: "ROOM";
    }>, z.ZodString]> & {
        enum: {
            DOCUMENT: "DOCUMENT";
            FOLDER: "FOLDER";
            ROOM: "ROOM";
        };
    }>>;
    roomId: z.ZodUUID;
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
type VaultRoomEffectivePermissionDefinition = z.infer<typeof VaultRoomEffectivePermissionSchemaDefinition>;
export interface VaultRoomEffectivePermissionSchemaInput extends z.input<typeof VaultRoomEffectivePermissionSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomEffectivePermission
 * @contractShape vault.room-effective-permission
 * @contractRole canonical
 */
export declare const VaultRoomEffectivePermissionSchema: z.ZodType<VaultRoomEffectivePermissionDefinition, VaultRoomEffectivePermissionSchemaInput>;
export type VaultRoomEffectivePermission = z.infer<typeof VaultRoomEffectivePermissionSchema>;
export {};
