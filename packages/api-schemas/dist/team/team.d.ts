import { z } from "zod/v4";
declare const TeamSchemaDefinition: z.ZodObject<{
    accessRevision: z.ZodNumber;
    companyDomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    companyEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    companyLegalName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    companyLogoHidden: z.ZodOptional<z.ZodBoolean>;
    companyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodISODateTime;
    id: z.ZodUUID;
    isOwner: z.ZodBoolean;
    logoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxSeats: z.ZodInt;
    memberRole: z.ZodUnion<readonly [z.ZodEnum<{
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
    name: z.ZodString;
    shareSubdomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveyDealSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveyDealType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveySubmittedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    timezone: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
type TeamDefinition = z.infer<typeof TeamSchemaDefinition>;
export interface TeamSchemaInput extends z.input<typeof TeamSchemaDefinition> {
}
/**
 * @openapiSchema Team
 * @endpoint GET /v1/teams
 * @endpoint GET /v1/teams/{teamId}
 * @contractShape team.team
 * @contractRole canonical
 */
export declare const TeamSchema: z.ZodType<TeamDefinition, TeamSchemaInput>;
export type Team = z.infer<typeof TeamSchema>;
export {};
//# sourceMappingURL=team.d.ts.map