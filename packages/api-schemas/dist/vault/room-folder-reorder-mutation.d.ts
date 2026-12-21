import { z } from "zod/v4";
declare const VaultRoomFolderReorderMutationSchemaDefinition: z.ZodObject<{
    folderId: z.ZodArray<z.ZodUUID>;
    parentFolderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type VaultRoomFolderReorderMutationDefinition = z.infer<typeof VaultRoomFolderReorderMutationSchemaDefinition>;
export interface VaultRoomFolderReorderMutationSchemaInput extends z.input<typeof VaultRoomFolderReorderMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomFolderReorderMutation
 * @contractShape vault.room-folder-reorder-mutation
 * @contractRole canonical
 */
export declare const VaultRoomFolderReorderMutationSchema: z.ZodType<VaultRoomFolderReorderMutationDefinition, VaultRoomFolderReorderMutationSchemaInput>;
export type VaultRoomFolderReorderMutation = z.infer<typeof VaultRoomFolderReorderMutationSchema>;
export {};
