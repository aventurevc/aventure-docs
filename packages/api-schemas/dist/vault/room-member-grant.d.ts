import { z } from "zod/v4";
declare const VaultRoomMemberGrantSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    grantedByUserId: z.ZodUUID;
    granteeType: z.ZodUnion<readonly [z.ZodEnum<{
        GUEST: "GUEST";
        MEMBER: "MEMBER";
    }>, z.ZodString]> & {
        enum: {
            GUEST: "GUEST";
            MEMBER: "MEMBER";
        };
    };
    guestEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    revokedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    role: z.ZodUnion<readonly [z.ZodEnum<{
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
    roomId: z.ZodUUID;
    userId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    vaultId: z.ZodUUID;
}, z.core.$strip>;
type VaultRoomMemberGrantDefinition = z.infer<typeof VaultRoomMemberGrantSchemaDefinition>;
export interface VaultRoomMemberGrantSchemaInput extends z.input<typeof VaultRoomMemberGrantSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomMemberGrant
 * @contractShape vault.room-member-grant
 * @contractRole canonical
 */
export declare const VaultRoomMemberGrantSchema: z.ZodType<VaultRoomMemberGrantDefinition, VaultRoomMemberGrantSchemaInput>;
export type VaultRoomMemberGrant = z.infer<typeof VaultRoomMemberGrantSchema>;
export {};
