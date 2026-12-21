import { z } from "zod/v4";
declare const TeamPendingInvitationSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    createdBy: z.ZodUUID;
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
    teamName: z.ZodString;
}, z.core.$strip>;
type TeamPendingInvitationDefinition = z.infer<typeof TeamPendingInvitationSchemaDefinition>;
export interface TeamPendingInvitationSchemaInput extends z.input<typeof TeamPendingInvitationSchemaDefinition> {
}
/**
 * @openapiSchema TeamPendingInvitation
 * @contractShape team.pending-invitation
 * @contractRole canonical
 */
export declare const TeamPendingInvitationSchema: z.ZodType<TeamPendingInvitationDefinition, TeamPendingInvitationSchemaInput>;
export type TeamPendingInvitation = z.infer<typeof TeamPendingInvitationSchema>;
export {};
