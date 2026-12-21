import { z } from "zod/v4";
declare const TeamMemberSchemaDefinition: z.ZodObject<{
    blockedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    canLeave: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    email: z.ZodString;
    joinedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    owner: z.ZodBoolean;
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
    userId: z.ZodUUID;
}, z.core.$strip>;
type TeamMemberDefinition = z.infer<typeof TeamMemberSchemaDefinition>;
export interface TeamMemberSchemaInput extends z.input<typeof TeamMemberSchemaDefinition> {
}
/**
 * @openapiSchema TeamMember
 * @contractShape team.member
 * @contractRole canonical
 */
export declare const TeamMemberSchema: z.ZodType<TeamMemberDefinition, TeamMemberSchemaInput>;
export type TeamMember = z.infer<typeof TeamMemberSchema>;
export {};
