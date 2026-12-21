import { z } from "zod/v4";
/**
 * Whether an entry in a Data Room index export is a folder or a document item.
 *
 * @openapiSchema VaultRoomIndexEntryType
 * @contractShape vault.room-index-entry-type
 * @contractRole canonical
 */
export declare const VaultRoomIndexEntryTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    DOCUMENT: "DOCUMENT";
    FOLDER: "FOLDER";
}>, z.ZodString]> & {
    enum: {
        DOCUMENT: "DOCUMENT";
        FOLDER: "FOLDER";
    };
};
export type VaultRoomIndexEntryType = z.infer<typeof VaultRoomIndexEntryTypeSchema>;
