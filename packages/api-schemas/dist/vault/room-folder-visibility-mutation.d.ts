import { z } from "zod/v4";
declare const VaultRoomFolderVisibilityMutationSchemaDefinition: z.ZodObject<{
    folderId: z.ZodArray<z.ZodUUID>;
    hidden: z.ZodBoolean;
}, z.core.$strip>;
type VaultRoomFolderVisibilityMutationDefinition = z.infer<typeof VaultRoomFolderVisibilityMutationSchemaDefinition>;
export interface VaultRoomFolderVisibilityMutationSchemaInput extends z.input<typeof VaultRoomFolderVisibilityMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomFolderVisibilityMutation
 * @contractShape vault.room-folder-visibility-mutation
 * @contractRole canonical
 */
export declare const VaultRoomFolderVisibilityMutationSchema: z.ZodType<VaultRoomFolderVisibilityMutationDefinition, VaultRoomFolderVisibilityMutationSchemaInput>;
export type VaultRoomFolderVisibilityMutation = z.infer<typeof VaultRoomFolderVisibilityMutationSchema>;
export {};
