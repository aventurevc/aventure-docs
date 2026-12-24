import { z } from "zod/v4";
declare const TeamRelationshipImportSchemaDefinition: z.ZodObject<{
    defaultTargetType: z.ZodUnion<readonly [z.ZodEnum<{
        ENTITY: "ENTITY";
        PERSON: "PERSON";
    }>, z.ZodString]> & {
        enum: {
            ENTITY: "ENTITY";
            PERSON: "PERSON";
        };
    };
    dryRun: z.ZodBoolean;
    entry: z.ZodArray<z.ZodType<{
        cohort?: string | null | undefined;
        contactEmail?: string | null | undefined;
        contactName?: string | null | undefined;
        contactRoleTitle?: string | null | undefined;
        lifecycle?: string | null | undefined;
        name: string;
        personEntityId?: string | null | undefined;
        relationshipStage?: string | null | undefined;
        relationshipType?: string[] | null | undefined;
        stage?: string | null | undefined;
        targetType?: string | null | undefined;
        website?: string | null | undefined;
    }, import("./relationship-import-entry.ts").TeamRelationshipImportEntrySchemaInput, z.core.$ZodTypeInternals<{
        cohort?: string | null | undefined;
        contactEmail?: string | null | undefined;
        contactName?: string | null | undefined;
        contactRoleTitle?: string | null | undefined;
        lifecycle?: string | null | undefined;
        name: string;
        personEntityId?: string | null | undefined;
        relationshipStage?: string | null | undefined;
        relationshipType?: string[] | null | undefined;
        stage?: string | null | undefined;
        targetType?: string | null | undefined;
        website?: string | null | undefined;
    }, import("./relationship-import-entry.ts").TeamRelationshipImportEntrySchemaInput>>>;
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
    updateExisting: z.ZodBoolean;
}, z.core.$strip>;
type TeamRelationshipImportDefinition = z.infer<typeof TeamRelationshipImportSchemaDefinition>;
export interface TeamRelationshipImportSchemaInput extends z.input<typeof TeamRelationshipImportSchemaDefinition> {
}
/**
 * @openapiSchema TeamRelationshipImport
 * @contractShape team.relationship-import
 * @contractRole canonical
 */
export declare const TeamRelationshipImportSchema: z.ZodType<TeamRelationshipImportDefinition, TeamRelationshipImportSchemaInput>;
export type TeamRelationshipImport = z.infer<typeof TeamRelationshipImportSchema>;
export {};
