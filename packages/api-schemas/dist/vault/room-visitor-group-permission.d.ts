import { z } from "zod/v4";
declare const VaultRoomVisitorGroupPermissionSchemaDefinition: z.ZodObject<{
    callerRole: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ADMIN: "ADMIN";
        EDITOR: "EDITOR";
        MANAGER: "MANAGER";
        MEMBER: "MEMBER";
        VIEWER: "VIEWER";
    }>, z.ZodString]> & {
        enum: {
            ADMIN: "ADMIN";
            EDITOR: "EDITOR";
            MANAGER: "MANAGER";
            MEMBER: "MEMBER";
            VIEWER: "VIEWER";
        };
    }>>;
    canDownload: z.ZodBoolean;
    canPrint: z.ZodBoolean;
    canView: z.ZodBoolean;
    createdAt: z.ZodISODateTime;
    id: z.ZodUUID;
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
    updatedAt: z.ZodISODateTime;
    vaultId: z.ZodUUID;
    visitorGroupId: z.ZodUUID;
    watermarkOverride: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type VaultRoomVisitorGroupPermissionDefinition = z.infer<typeof VaultRoomVisitorGroupPermissionSchemaDefinition>;
export interface VaultRoomVisitorGroupPermissionSchemaInput extends z.input<typeof VaultRoomVisitorGroupPermissionSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomVisitorGroupPermission
 * @contractShape vault.room-visitor-group-permission
 * @contractRole canonical
 */
export declare const VaultRoomVisitorGroupPermissionSchema: z.ZodType<VaultRoomVisitorGroupPermissionDefinition, VaultRoomVisitorGroupPermissionSchemaInput>;
export type VaultRoomVisitorGroupPermission = z.infer<typeof VaultRoomVisitorGroupPermissionSchema>;
export {};
