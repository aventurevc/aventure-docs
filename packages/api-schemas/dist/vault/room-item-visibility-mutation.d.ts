import { z } from "zod/v4";
declare const VaultRoomItemVisibilityMutationSchemaDefinition: z.ZodObject<{
    hidden: z.ZodBoolean;
    itemId: z.ZodArray<z.ZodUUID>;
}, z.core.$strip>;
type VaultRoomItemVisibilityMutationDefinition = z.infer<typeof VaultRoomItemVisibilityMutationSchemaDefinition>;
export interface VaultRoomItemVisibilityMutationSchemaInput extends z.input<typeof VaultRoomItemVisibilityMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomItemVisibilityMutation
 * @contractShape vault.room-item-visibility-mutation
 * @contractRole canonical
 */
export declare const VaultRoomItemVisibilityMutationSchema: z.ZodType<VaultRoomItemVisibilityMutationDefinition, VaultRoomItemVisibilityMutationSchemaInput>;
export type VaultRoomItemVisibilityMutation = z.infer<typeof VaultRoomItemVisibilityMutationSchema>;
export {};
