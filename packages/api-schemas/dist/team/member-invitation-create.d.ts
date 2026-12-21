import { z } from "zod/v4";
declare const TeamMemberInvitationCreateSchemaDefinition: z.ZodObject<{
    email: z.ZodNullable<z.ZodEmail>;
    role: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ADMIN: "ADMIN";
        MANAGER: "MANAGER";
        MEMBER: "MEMBER";
    }>, z.ZodString]> & {
        enum: {
            ADMIN: "ADMIN";
            MANAGER: "MANAGER";
            MEMBER: "MEMBER";
        };
    }>>;
}, z.core.$strip>;
type TeamMemberInvitationCreateDefinition = z.infer<typeof TeamMemberInvitationCreateSchemaDefinition>;
export interface TeamMemberInvitationCreateSchemaInput extends z.input<typeof TeamMemberInvitationCreateSchemaDefinition> {
}
/**
 * Invite one person to a team
 *
 * @openapiSchema TeamMemberInvitationCreate
 * @contractShape team.member-invitation-create
 * @contractRole canonical
 */
export declare const TeamMemberInvitationCreateSchema: z.ZodType<TeamMemberInvitationCreateDefinition, TeamMemberInvitationCreateSchemaInput>;
export type TeamMemberInvitationCreate = z.infer<typeof TeamMemberInvitationCreateSchema>;
export {};
