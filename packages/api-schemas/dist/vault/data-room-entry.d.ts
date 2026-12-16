import { z } from "zod/v4";
declare const VaultDataRoomEntrySchemaDefinition: z.ZodObject<{
    addedByUserId: z.ZodUUID;
    createdAt: z.ZodISODateTime;
    documentHidden: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    documentId: z.ZodUUID;
    documentName: z.ZodString;
    externalUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    hidden: z.ZodBoolean;
    id: z.ZodUUID;
    indexLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    roomId: z.ZodUUID;
    sortOrder: z.ZodInt;
    updatedAt: z.ZodISODateTime;
    vaultId: z.ZodUUID;
}, z.core.$strip>;
type VaultDataRoomEntryDefinition = z.infer<typeof VaultDataRoomEntrySchemaDefinition>;
export interface VaultDataRoomEntrySchemaInput extends z.input<typeof VaultDataRoomEntrySchemaDefinition> {
}
/**
 * @openapiSchema VaultDataRoomEntry
 * @contractShape vault.data-room-entry
 * @contractRole canonical
 */
export declare const VaultDataRoomEntrySchema: z.ZodType<VaultDataRoomEntryDefinition, VaultDataRoomEntrySchemaInput>;
export type VaultDataRoomEntry = z.infer<typeof VaultDataRoomEntrySchema>;
export {};
