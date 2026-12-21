// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultFolderSchemaDefinition = z.object({
    /** Color a folder shows in the library */
    color: z.enum(["GRAY", "RED", "ORANGE", "YELLOW", "GREEN", "BLUE", "BLACK"]).nullish(),
    createdAt: z.iso.datetime({ offset: true }),
    /** Whether the folder is hidden from the main library listing */
    hidden: z.boolean(),
    /** Icon a folder shows in the library */
    icon: z
        .enum([
        "FOLDER",
        "FOLDER_OPEN",
        "BRIEFCASE",
        "ARCHIVE",
        "BOX",
        "FILE",
        "BOOK",
        "BOOKMARK",
        "STAR",
        "HEART",
        "LOCK",
        "SHIELD",
        "USERS",
        "SETTINGS",
        "TAG",
        "LAYERS",
        "GLOBE",
        "HOME",
        "MAIL",
        "IMAGE",
        "VIDEO",
        "MUSIC",
        "PALETTE",
        "PEN_TOOL",
        "LIGHTBULB",
        "ZAP",
        "WRENCH",
        "SPARKLES",
        "CLOUD",
        "FLAG",
        "AWARD",
        "FLAME",
        "BELL",
        "SUN",
        "HASH",
    ])
        .nullish(),
    id: z.uuid(),
    name: z.string(),
    /** Containing folder; absent for a root folder */
    parentId: z.uuid().nullish(),
    sortOrder: z.int(),
    updatedAt: z.iso.datetime({ offset: true }),
    /** Workspace that holds the folder */
    vaultId: z.uuid(),
});
/**
 * @openapiSchema VaultFolder
 * @contractShape vault.folder
 * @contractRole canonical
 */
export const VaultFolderSchema = VaultFolderSchemaDefinition;
