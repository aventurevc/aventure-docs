import { z } from "zod/v4";
declare const TeamRelationshipSchemaDefinition: z.ZodObject<{
    cohort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodISODateTime;
    entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    entityLogoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    entityPublicPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hasBouncedContact: z.ZodBoolean;
    id: z.ZodUUID;
    lifecycle: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        ARCHIVED: "ARCHIVED";
        CURRENT: "CURRENT";
        EXITED: "EXITED";
        PROSPECTIVE: "PROSPECTIVE";
    }>, z.ZodString]> & {
        enum: {
            ARCHIVED: "ARCHIVED";
            CURRENT: "CURRENT";
            EXITED: "EXITED";
            PROSPECTIVE: "PROSPECTIVE";
        };
    }>;
    name: z.ZodString;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ownerUserId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    person: z.ZodArray<z.ZodType<{
        createdAt: string;
        email: string;
        id: string;
        isPrimary: boolean;
        latestEmailStatus?: string | null | undefined;
        name: string;
        personEntityId?: string | null | undefined;
        relationshipId: string;
        roleTitle?: string | null | undefined;
        updatedAt: string;
        userId?: string | null | undefined;
    }, import("./relationship-person.ts").TeamRelationshipPersonSchemaInput, z.core.$ZodTypeInternals<{
        createdAt: string;
        email: string;
        id: string;
        isPrimary: boolean;
        latestEmailStatus?: string | null | undefined;
        name: string;
        personEntityId?: string | null | undefined;
        relationshipId: string;
        roleTitle?: string | null | undefined;
        updatedAt: string;
        userId?: string | null | undefined;
    }, import("./relationship-person.ts").TeamRelationshipPersonSchemaInput>>>;
    personEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    relationshipStage: z.ZodUnion<readonly [z.ZodEnum<{
        BOTH: "BOTH";
        CURRENT: "CURRENT";
        PROSPECTIVE: "PROSPECTIVE";
    }>, z.ZodString]> & {
        enum: {
            BOTH: "BOTH";
            CURRENT: "CURRENT";
            PROSPECTIVE: "PROSPECTIVE";
        };
    };
    relationshipType: z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        CLIENT: "CLIENT";
        INVESTOR: "INVESTOR";
        PORTFOLIO_COMPANY: "PORTFOLIO_COMPANY";
        VENDOR: "VENDOR";
    }>, z.ZodString]> & {
        enum: {
            CLIENT: "CLIENT";
            INVESTOR: "INVESTOR";
            PORTFOLIO_COMPANY: "PORTFOLIO_COMPANY";
            VENDOR: "VENDOR";
        };
    }>;
    revision: z.ZodInt;
    stage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        EXITED: "EXITED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            ARCHIVED: "ARCHIVED";
            EXITED: "EXITED";
        };
    };
    targetType: z.ZodUnion<readonly [z.ZodEnum<{
        ENTITY: "ENTITY";
        PERSON: "PERSON";
    }>, z.ZodString]> & {
        enum: {
            ENTITY: "ENTITY";
            PERSON: "PERSON";
        };
    };
    teamId: z.ZodUUID;
    updatedAt: z.ZodISODateTime;
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamRelationshipDefinition = z.infer<typeof TeamRelationshipSchemaDefinition>;
export interface TeamRelationshipSchemaInput extends z.input<typeof TeamRelationshipSchemaDefinition> {
}
/**
 * @openapiSchema TeamRelationship
 * @contractShape team.relationship
 * @contractRole canonical
 */
export declare const TeamRelationshipSchema: z.ZodType<TeamRelationshipDefinition, TeamRelationshipSchemaInput>;
export type TeamRelationship = z.infer<typeof TeamRelationshipSchema>;
export {};
