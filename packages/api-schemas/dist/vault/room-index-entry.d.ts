import { z } from "zod/v4";
declare const VaultRoomIndexEntrySchemaDefinition: z.ZodObject<{
    canDownload: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    canPrint: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    createdAt: z.ZodISODateTime;
    depth: z.ZodInt;
    documentHidden: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    downloadOnly: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    embeddingStatus: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        EXCLUDED: "EXCLUDED";
        FAILED: "FAILED";
        INDEXED: "INDEXED";
        IN_PROGRESS: "IN_PROGRESS";
        UNKNOWN: "UNKNOWN";
    }>, z.ZodString]> & {
        enum: {
            EXCLUDED: "EXCLUDED";
            FAILED: "FAILED";
            INDEXED: "INDEXED";
            IN_PROGRESS: "IN_PROGRESS";
            UNKNOWN: "UNKNOWN";
        };
    }>>;
    entryType: z.ZodUnion<readonly [z.ZodEnum<{
        DOCUMENT: "DOCUMENT";
        FOLDER: "FOLDER";
    }>, z.ZodString]> & {
        enum: {
            DOCUMENT: "DOCUMENT";
            FOLDER: "FOLDER";
        };
    };
    externalUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hidden: z.ZodBoolean;
    id: z.ZodUUID;
    indexLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    parentFolderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    published: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    signable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    sortOrder: z.ZodInt;
    updatedAt: z.ZodISODateTime;
    watermarkOverride: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type VaultRoomIndexEntryDefinition = z.infer<typeof VaultRoomIndexEntrySchemaDefinition>;
export interface VaultRoomIndexEntrySchemaInput extends z.input<typeof VaultRoomIndexEntrySchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomIndexEntry
 * @contractShape vault.room-index-entry
 * @contractRole canonical
 */
export declare const VaultRoomIndexEntrySchema: z.ZodType<VaultRoomIndexEntryDefinition, VaultRoomIndexEntrySchemaInput>;
export type VaultRoomIndexEntry = z.infer<typeof VaultRoomIndexEntrySchema>;
export {};
