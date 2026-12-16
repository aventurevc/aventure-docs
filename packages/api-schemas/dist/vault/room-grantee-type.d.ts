import { z } from "zod/v4";
/**
 * Whether a room grant targets a workspace member or an external guest email.
 *
 * @openapiSchema VaultRoomGranteeType
 * @contractShape vault.room-grantee-type
 * @contractRole canonical
 */
export declare const VaultRoomGranteeTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    GUEST: "GUEST";
    MEMBER: "MEMBER";
}>, z.ZodString]> & {
    enum: {
        GUEST: "GUEST";
        MEMBER: "MEMBER";
    };
};
export type VaultRoomGranteeType = z.infer<typeof VaultRoomGranteeTypeSchema>;
