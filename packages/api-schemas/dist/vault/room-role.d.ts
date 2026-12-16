import { z } from "zod/v4";
/**
 * Role granted within one Data Room; guests are restricted to MEMBER, EDITOR, or VIEWER.
 *
 * @openapiSchema VaultRoomRole
 * @contractShape vault.room-role
 * @contractRole canonical
 */
export declare const VaultRoomRoleSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ADMIN: "ADMIN";
    EDITOR: "EDITOR";
    MANAGER: "MANAGER";
    MEMBER: "MEMBER";
    VIEWER: "VIEWER";
}>, z.ZodString]> & {
    enum: {
        ADMIN: "ADMIN";
        EDITOR: "EDITOR";
        MANAGER: "MANAGER";
        MEMBER: "MEMBER";
        VIEWER: "VIEWER";
    };
};
export type VaultRoomRole = z.infer<typeof VaultRoomRoleSchema>;
