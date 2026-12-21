import { z } from "zod/v4";
declare const VaultRoomItemReorderMutationSchemaDefinition: z.ZodObject<{
    item: z.ZodArray<z.ZodType<{
        folderId?: string | null | undefined;
        itemId: string;
        sortOrder: number;
    }, import("./room-item-order.ts").VaultRoomItemOrderSchemaInput, z.core.$ZodTypeInternals<{
        folderId?: string | null | undefined;
        itemId: string;
        sortOrder: number;
    }, import("./room-item-order.ts").VaultRoomItemOrderSchemaInput>>>;
}, z.core.$strip>;
type VaultRoomItemReorderMutationDefinition = z.infer<typeof VaultRoomItemReorderMutationSchemaDefinition>;
export interface VaultRoomItemReorderMutationSchemaInput extends z.input<typeof VaultRoomItemReorderMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomItemReorderMutation
 * @contractShape vault.room-item-reorder-mutation
 * @contractRole canonical
 */
export declare const VaultRoomItemReorderMutationSchema: z.ZodType<VaultRoomItemReorderMutationDefinition, VaultRoomItemReorderMutationSchemaInput>;
export type VaultRoomItemReorderMutation = z.infer<typeof VaultRoomItemReorderMutationSchema>;
export {};
