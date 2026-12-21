// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultFolderMutationSchemaDefinition = z.object({
    /** Color a folder shows in the library */
    color: z.enum(["GRAY", "RED", "ORANGE", "YELLOW", "GREEN", "BLUE", "BLACK"]).nullish(),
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
    /** Folder name, 1 to 255 characters; required on creation */
    name: z.string().max(255).nullish(),
    /** Containing folder; null places the folder at the library root */
    parentId: z.uuid().nullish(),
    sortOrder: z.int().nullish(),
});
/**
 * @openapiSchema VaultFolderMutation
 * @contractShape vault.folder-mutation
 * @contractRole canonical
 */
export const VaultFolderMutationSchema = VaultFolderMutationSchemaDefinition;
