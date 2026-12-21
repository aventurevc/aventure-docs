import { z } from "zod/v4";
declare const VaultFolderSchemaDefinition: z.ZodObject<{
    color: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        BLACK: "BLACK";
        BLUE: "BLUE";
        GRAY: "GRAY";
        GREEN: "GREEN";
        ORANGE: "ORANGE";
        RED: "RED";
        YELLOW: "YELLOW";
    }>>>;
    createdAt: z.ZodISODateTime;
    hidden: z.ZodBoolean;
    icon: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        ARCHIVE: "ARCHIVE";
        AWARD: "AWARD";
        BELL: "BELL";
        BOOK: "BOOK";
        BOOKMARK: "BOOKMARK";
        BOX: "BOX";
        BRIEFCASE: "BRIEFCASE";
        CLOUD: "CLOUD";
        FILE: "FILE";
        FLAG: "FLAG";
        FLAME: "FLAME";
        FOLDER: "FOLDER";
        FOLDER_OPEN: "FOLDER_OPEN";
        GLOBE: "GLOBE";
        HASH: "HASH";
        HEART: "HEART";
        HOME: "HOME";
        IMAGE: "IMAGE";
        LAYERS: "LAYERS";
        LIGHTBULB: "LIGHTBULB";
        LOCK: "LOCK";
        MAIL: "MAIL";
        MUSIC: "MUSIC";
        PALETTE: "PALETTE";
        PEN_TOOL: "PEN_TOOL";
        SETTINGS: "SETTINGS";
        SHIELD: "SHIELD";
        SPARKLES: "SPARKLES";
        STAR: "STAR";
        SUN: "SUN";
        TAG: "TAG";
        USERS: "USERS";
        VIDEO: "VIDEO";
        WRENCH: "WRENCH";
        ZAP: "ZAP";
    }>>>;
    id: z.ZodUUID;
    name: z.ZodString;
    parentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    sortOrder: z.ZodInt;
    updatedAt: z.ZodISODateTime;
    vaultId: z.ZodUUID;
}, z.core.$strip>;
type VaultFolderDefinition = z.infer<typeof VaultFolderSchemaDefinition>;
export interface VaultFolderSchemaInput extends z.input<typeof VaultFolderSchemaDefinition> {
}
/**
 * @openapiSchema VaultFolder
 * @contractShape vault.folder
 * @contractRole canonical
 */
export declare const VaultFolderSchema: z.ZodType<VaultFolderDefinition, VaultFolderSchemaInput>;
export type VaultFolder = z.infer<typeof VaultFolderSchema>;
export {};
