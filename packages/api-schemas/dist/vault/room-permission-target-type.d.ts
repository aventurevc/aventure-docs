import { z } from "zod/v4";
/**
 * Scope level of a visitor-group permission rule inside a Data Room.
 *
 * @openapiSchema VaultRoomPermissionTargetType
 * @contractShape vault.room-permission-target-type
 * @contractRole canonical
 */
export declare const VaultRoomPermissionTargetTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    DOCUMENT: "DOCUMENT";
    FOLDER: "FOLDER";
    ROOM: "ROOM";
}>, z.ZodString]> & {
    enum: {
        DOCUMENT: "DOCUMENT";
        FOLDER: "FOLDER";
        ROOM: "ROOM";
    };
};
export type VaultRoomPermissionTargetType = z.infer<typeof VaultRoomPermissionTargetTypeSchema>;
