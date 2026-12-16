import { z } from "zod/v4";
declare const VaultRoomMemberGrantMutationSchemaDefinition: z.ZodObject<{
    granteeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        GUEST: "GUEST";
        MEMBER: "MEMBER";
    }>, z.ZodString]> & {
        enum: {
            GUEST: "GUEST";
            MEMBER: "MEMBER";
        };
    }>>;
    guestEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    role: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>;
    userId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type VaultRoomMemberGrantMutationDefinition = z.infer<typeof VaultRoomMemberGrantMutationSchemaDefinition>;
export interface VaultRoomMemberGrantMutationSchemaInput extends z.input<typeof VaultRoomMemberGrantMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomMemberGrantMutation
 * @contractShape vault.room-member-grant-mutation
 * @contractRole canonical
 */
export declare const VaultRoomMemberGrantMutationSchema: z.ZodType<VaultRoomMemberGrantMutationDefinition, VaultRoomMemberGrantMutationSchemaInput>;
export type VaultRoomMemberGrantMutation = z.infer<typeof VaultRoomMemberGrantMutationSchema>;
export {};
