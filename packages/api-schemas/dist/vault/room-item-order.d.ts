import { z } from "zod/v4";
declare const VaultRoomItemOrderSchemaDefinition: z.ZodObject<{
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    itemId: z.ZodUUID;
    sortOrder: z.ZodInt;
}, z.core.$strip>;
type VaultRoomItemOrderDefinition = z.infer<typeof VaultRoomItemOrderSchemaDefinition>;
export interface VaultRoomItemOrderSchemaInput extends z.input<typeof VaultRoomItemOrderSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomItemOrder
 * @contractShape vault.room-item-order
 * @contractRole canonical
 */
export declare const VaultRoomItemOrderSchema: z.ZodType<VaultRoomItemOrderDefinition, VaultRoomItemOrderSchemaInput>;
export type VaultRoomItemOrder = z.infer<typeof VaultRoomItemOrderSchema>;
export {};
