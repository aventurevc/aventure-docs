import { z } from "zod/v4";
declare const VaultDataRoomSchemaDefinition: z.ZodObject<{
    archivedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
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
    createdAt: z.ZodISODateTime;
    creatorUserId: z.ZodUUID;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    documentHiddenInRoom: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    documentPlacement: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        ABSENT: "ABSENT";
        HIDDEN: "HIDDEN";
        PLACED: "PLACED";
    }>>>;
    formTemplateFolderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    frozenAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    id: z.ZodUUID;
    indexNumberingMode: z.ZodUnion<readonly [z.ZodEnum<{
        FLAT: "FLAT";
        HIERARCHICAL: "HIERARCHICAL";
        NONE: "NONE";
    }>, z.ZodString]> & {
        enum: {
            FLAT: "FLAT";
            HIERARCHICAL: "HIERARCHICAL";
            NONE: "NONE";
        };
    };
    isTemplate: z.ZodBoolean;
    name: z.ZodString;
    signedFormFolderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        FROZEN: "FROZEN";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            ARCHIVED: "ARCHIVED";
            FROZEN: "FROZEN";
        };
    };
    templateSourceRoomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    updatedAt: z.ZodISODateTime;
    vaultId: z.ZodUUID;
}, z.core.$strip>;
type VaultDataRoomDefinition = z.infer<typeof VaultDataRoomSchemaDefinition>;
export interface VaultDataRoomSchemaInput extends z.input<typeof VaultDataRoomSchemaDefinition> {
}
/**
 * @openapiSchema VaultDataRoom
 * @contractShape vault.data-room
 * @contractRole canonical
 */
export declare const VaultDataRoomSchema: z.ZodType<VaultDataRoomDefinition, VaultDataRoomSchemaInput>;
export type VaultDataRoom = z.infer<typeof VaultDataRoomSchema>;
export {};
