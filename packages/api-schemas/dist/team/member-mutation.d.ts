import { z } from "zod/v4";
declare const TeamMemberMutationSchemaDefinition: z.ZodObject<{
    blocked: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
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
type TeamMemberMutationDefinition = z.infer<typeof TeamMemberMutationSchemaDefinition>;
export interface TeamMemberMutationSchemaInput extends z.input<typeof TeamMemberMutationSchemaDefinition> {
}
/**
 * Change one team member's role or access
 *
 * @openapiSchema TeamMemberMutation
 * @contractShape team.member-mutation
 * @contractRole canonical
 */
export declare const TeamMemberMutationSchema: z.ZodType<TeamMemberMutationDefinition, TeamMemberMutationSchemaInput>;
export type TeamMemberMutation = z.infer<typeof TeamMemberMutationSchema>;
export {};
