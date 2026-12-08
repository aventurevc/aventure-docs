import { z } from "zod/v4";
/**
 * Team role: ADMIN manages team settings, members, and invitations; MANAGER manages content; MEMBER works with workspace resources.
 *
 * @openapiSchema TeamMemberRole
 * @endpoint GET /v1/teams
 * @endpoint GET /v1/teams/{teamId}
 * @usedBySchema TeamSchema
 * @contractShape team.member-role
 * @contractRole canonical
 */
export declare const TeamMemberRoleSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type TeamMemberRole = z.infer<typeof TeamMemberRoleSchema>;
//# sourceMappingURL=member-role.d.ts.map