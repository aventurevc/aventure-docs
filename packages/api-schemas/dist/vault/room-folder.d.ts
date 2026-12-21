import { z } from "zod/v4";
declare const VaultRoomFolderSchemaDefinition: z.ZodObject<{
    folder: z.ZodType<{
        color?: "BLACK" | "BLUE" | "GRAY" | "GREEN" | "ORANGE" | "RED" | "YELLOW" | null | undefined;
        createdAt: string;
        hidden: boolean;
        icon?: "ARCHIVE" | "AWARD" | "BELL" | "BOOK" | "BOOKMARK" | "BOX" | "BRIEFCASE" | "CLOUD" | "FILE" | "FLAG" | "FLAME" | "FOLDER" | "FOLDER_OPEN" | "GLOBE" | "HASH" | "HEART" | "HOME" | "IMAGE" | "LAYERS" | "LIGHTBULB" | "LOCK" | "MAIL" | "MUSIC" | "PALETTE" | "PEN_TOOL" | "SETTINGS" | "SHIELD" | "SPARKLES" | "STAR" | "SUN" | "TAG" | "USERS" | "VIDEO" | "WRENCH" | "ZAP" | null | undefined;
        id: string;
        name: string;
        parentId?: string | null | undefined;
        sortOrder: number;
        updatedAt: string;
        vaultId: string;
    }, import("./folder.ts").VaultFolderSchemaInput, z.core.$ZodTypeInternals<{
        color?: "BLACK" | "BLUE" | "GRAY" | "GREEN" | "ORANGE" | "RED" | "YELLOW" | null | undefined;
        createdAt: string;
        hidden: boolean;
        icon?: "ARCHIVE" | "AWARD" | "BELL" | "BOOK" | "BOOKMARK" | "BOX" | "BRIEFCASE" | "CLOUD" | "FILE" | "FLAG" | "FLAME" | "FOLDER" | "FOLDER_OPEN" | "GLOBE" | "HASH" | "HEART" | "HOME" | "IMAGE" | "LAYERS" | "LIGHTBULB" | "LOCK" | "MAIL" | "MUSIC" | "PALETTE" | "PEN_TOOL" | "SETTINGS" | "SHIELD" | "SPARKLES" | "STAR" | "SUN" | "TAG" | "USERS" | "VIDEO" | "WRENCH" | "ZAP" | null | undefined;
        id: string;
        name: string;
        parentId?: string | null | undefined;
        sortOrder: number;
        updatedAt: string;
        vaultId: string;
    }, import("./folder.ts").VaultFolderSchemaInput>>;
    indexLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    roomId: z.ZodUUID;
}, z.core.$strip>;
type VaultRoomFolderDefinition = z.infer<typeof VaultRoomFolderSchemaDefinition>;
export interface VaultRoomFolderSchemaInput extends z.input<typeof VaultRoomFolderSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomFolder
 * @contractShape vault.room-folder
 * @contractRole canonical
 */
export declare const VaultRoomFolderSchema: z.ZodType<VaultRoomFolderDefinition, VaultRoomFolderSchemaInput>;
export type VaultRoomFolder = z.infer<typeof VaultRoomFolderSchema>;
export {};
