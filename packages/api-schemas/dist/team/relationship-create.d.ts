import { z } from "zod/v4";
declare const TeamRelationshipCreateSchemaDefinition: z.ZodObject<{
    cohort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    creationKey: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    lifecycle: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>;
    name: z.ZodString;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ownerUserId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    person: z.ZodArray<z.ZodType<{
        email: string;
        isPrimary: boolean;
        name: string;
        personEntityId?: string | null | undefined;
        roleTitle?: string | null | undefined;
    }, import("./relationship-contact-create.ts").TeamRelationshipContactCreateSchemaInput, z.core.$ZodTypeInternals<{
        email: string;
        isPrimary: boolean;
        name: string;
        personEntityId?: string | null | undefined;
        roleTitle?: string | null | undefined;
    }, import("./relationship-contact-create.ts").TeamRelationshipContactCreateSchemaInput>>>;
    personEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    relationshipStage: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        BOTH: "BOTH";
        CURRENT: "CURRENT";
        PROSPECTIVE: "PROSPECTIVE";
    }>, z.ZodString]> & {
        enum: {
            BOTH: "BOTH";
            CURRENT: "CURRENT";
            PROSPECTIVE: "PROSPECTIVE";
        };
    }>>;
    relationshipType: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>>;
    stage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        EXITED: "EXITED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            ARCHIVED: "ARCHIVED";
            EXITED: "EXITED";
        };
    }>>;
    targetType: z.ZodUnion<readonly [z.ZodEnum<{
        ENTITY: "ENTITY";
        PERSON: "PERSON";
    }>, z.ZodString]> & {
        enum: {
            ENTITY: "ENTITY";
            PERSON: "PERSON";
        };
    };
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamRelationshipCreateDefinition = z.infer<typeof TeamRelationshipCreateSchemaDefinition>;
export interface TeamRelationshipCreateSchemaInput extends z.input<typeof TeamRelationshipCreateSchemaDefinition> {
}
/**
 * @openapiSchema TeamRelationshipCreate
 * @contractShape team.relationship-create
 * @contractRole canonical
 */
export declare const TeamRelationshipCreateSchema: z.ZodType<TeamRelationshipCreateDefinition, TeamRelationshipCreateSchemaInput>;
export type TeamRelationshipCreate = z.infer<typeof TeamRelationshipCreateSchema>;
export {};
