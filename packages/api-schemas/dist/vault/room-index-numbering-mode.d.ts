import { z } from "zod/v4";
/**
 * How room index labels are computed across folders and documents.
 *
 * @openapiSchema VaultRoomIndexNumberingMode
 * @contractShape vault.room-index-numbering-mode
 * @contractRole canonical
 */
export declare const VaultRoomIndexNumberingModeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    FLAT: "FLAT";
    HIERARCHICAL: "HIERARCHICAL";
    NONE: "NONE";
}>, z.ZodString]> & {
    enum: {
        FLAT: "FLAT";
        HIERARCHICAL: "HIERARCHICAL";
        NONE: "NONE";
    };
};
export type VaultRoomIndexNumberingMode = z.infer<typeof VaultRoomIndexNumberingModeSchema>;
