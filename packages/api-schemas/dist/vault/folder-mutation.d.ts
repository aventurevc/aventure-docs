import { z } from "zod/v4";
declare const VaultFolderMutationSchemaDefinition: z.ZodObject<{
    color: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        BLACK: "BLACK";
        BLUE: "BLUE";
        GRAY: "GRAY";
        GREEN: "GREEN";
        ORANGE: "ORANGE";
        RED: "RED";
        YELLOW: "YELLOW";
    }>>>;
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
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    parentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    sortOrder: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type VaultFolderMutationDefinition = z.infer<typeof VaultFolderMutationSchemaDefinition>;
export interface VaultFolderMutationSchemaInput extends z.input<typeof VaultFolderMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultFolderMutation
 * @contractShape vault.folder-mutation
 * @contractRole canonical
 */
export declare const VaultFolderMutationSchema: z.ZodType<VaultFolderMutationDefinition, VaultFolderMutationSchemaInput>;
export type VaultFolderMutation = z.infer<typeof VaultFolderMutationSchema>;
export {};
