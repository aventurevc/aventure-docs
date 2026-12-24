import { z } from "zod/v4";
declare const TeamRelationshipImportEntrySchemaDefinition: z.ZodObject<{
    cohort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactRoleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    targetType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ENTITY: "ENTITY";
        PERSON: "PERSON";
    }>, z.ZodString]> & {
        enum: {
            ENTITY: "ENTITY";
            PERSON: "PERSON";
        };
    }>>;
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamRelationshipImportEntryDefinition = z.infer<typeof TeamRelationshipImportEntrySchemaDefinition>;
export interface TeamRelationshipImportEntrySchemaInput extends z.input<typeof TeamRelationshipImportEntrySchemaDefinition> {
}
/**
 * @openapiSchema TeamRelationshipImportEntry
 * @contractShape team.relationship-import-entry
 * @contractRole canonical
 */
export declare const TeamRelationshipImportEntrySchema: z.ZodType<TeamRelationshipImportEntryDefinition, TeamRelationshipImportEntrySchemaInput>;
export type TeamRelationshipImportEntry = z.infer<typeof TeamRelationshipImportEntrySchema>;
export {};
