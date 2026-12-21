import { z } from "zod/v4";
declare const TeamMemberInvitationSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    createdBy: z.ZodUUID;
    delivery: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        FAILED: "FAILED";
        SENT: "SENT";
    }>, z.ZodString]> & {
        enum: {
            FAILED: "FAILED";
            SENT: "SENT";
        };
    }>>;
    email: z.ZodString;
    expiresAt: z.ZodISODateTime;
    id: z.ZodUUID;
    role: z.ZodUnion<readonly [z.ZodEnum<{
        ADMIN: "ADMIN";
        MANAGER: "MANAGER";
        MEMBER: "MEMBER";
    }>, z.ZodString]> & {
        enum: {
            ADMIN: "ADMIN";
            MANAGER: "MANAGER";
            MEMBER: "MEMBER";
        };
    };
    teamId: z.ZodUUID;
}, z.core.$strip>;
type TeamMemberInvitationDefinition = z.infer<typeof TeamMemberInvitationSchemaDefinition>;
export interface TeamMemberInvitationSchemaInput extends z.input<typeof TeamMemberInvitationSchemaDefinition> {
}
/**
 * @openapiSchema TeamMemberInvitation
 * @contractShape team.member-invitation
 * @contractRole canonical
 */
export declare const TeamMemberInvitationSchema: z.ZodType<TeamMemberInvitationDefinition, TeamMemberInvitationSchemaInput>;
export type TeamMemberInvitation = z.infer<typeof TeamMemberInvitationSchema>;
export {};
