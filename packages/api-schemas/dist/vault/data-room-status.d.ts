import { z } from "zod/v4";
/**
 * Lifecycle status of a Data Room: ACTIVE accepts edits, FROZEN locks content and rules, ARCHIVED retires the room.
 *
 * @openapiSchema VaultDataRoomStatus
 * @contractShape vault.data-room-status
 * @contractRole canonical
 */
export declare const VaultDataRoomStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACTIVE: "ACTIVE";
    ARCHIVED: "ARCHIVED";
    FROZEN: "FROZEN";
}>, z.ZodString]> & {
    enum: {
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        FROZEN: "FROZEN";
    };
};
export type VaultDataRoomStatus = z.infer<typeof VaultDataRoomStatusSchema>;
