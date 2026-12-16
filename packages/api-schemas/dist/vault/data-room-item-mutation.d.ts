import { z } from "zod/v4";
declare const VaultDataRoomItemMutationSchemaDefinition: z.ZodObject<{
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    hidden: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    sortOrder: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type VaultDataRoomItemMutationDefinition = z.infer<typeof VaultDataRoomItemMutationSchemaDefinition>;
export interface VaultDataRoomItemMutationSchemaInput extends z.input<typeof VaultDataRoomItemMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultDataRoomItemMutation
 * @contractShape vault.data-room-item-mutation
 * @contractRole canonical
 */
export declare const VaultDataRoomItemMutationSchema: z.ZodType<VaultDataRoomItemMutationDefinition, VaultDataRoomItemMutationSchemaInput>;
export type VaultDataRoomItemMutation = z.infer<typeof VaultDataRoomItemMutationSchema>;
export {};
