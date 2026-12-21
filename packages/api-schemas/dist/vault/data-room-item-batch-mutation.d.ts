import { z } from "zod/v4";
declare const VaultDataRoomItemBatchMutationSchemaDefinition: z.ZodObject<{
    documentId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    libraryFolderId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
}, z.core.$strip>;
type VaultDataRoomItemBatchMutationDefinition = z.infer<typeof VaultDataRoomItemBatchMutationSchemaDefinition>;
export interface VaultDataRoomItemBatchMutationSchemaInput extends z.input<typeof VaultDataRoomItemBatchMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultDataRoomItemBatchMutation
 * @contractShape vault.data-room-item-batch-mutation
 * @contractRole canonical
 */
export declare const VaultDataRoomItemBatchMutationSchema: z.ZodType<VaultDataRoomItemBatchMutationDefinition, VaultDataRoomItemBatchMutationSchemaInput>;
export type VaultDataRoomItemBatchMutation = z.infer<typeof VaultDataRoomItemBatchMutationSchema>;
export {};
