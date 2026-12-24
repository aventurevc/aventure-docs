import { z } from "zod/v4";
declare const TeamRelationshipImportOutcomeSchemaDefinition: z.ZodObject<{
    createdCount: z.ZodInt;
    defaultLifecycle: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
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
    defaultRelationshipStage: z.ZodUnion<readonly [z.ZodEnum<{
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
    defaultRelationshipType: z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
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
        companyEntityId?: string | null | undefined;
        disposition: string;
        index: number;
        message?: string | null | undefined;
        name: string;
        normalizedDomain?: string | null | undefined;
        portfolioCompanyId?: string | null | undefined;
    }, import("./relationship-import-entry-outcome.ts").TeamRelationshipImportEntryOutcomeSchemaInput, z.core.$ZodTypeInternals<{
        companyEntityId?: string | null | undefined;
        disposition: string;
        index: number;
        message?: string | null | undefined;
        name: string;
        normalizedDomain?: string | null | undefined;
        portfolioCompanyId?: string | null | undefined;
    }, import("./relationship-import-entry-outcome.ts").TeamRelationshipImportEntryOutcomeSchemaInput>>>;
    invalidCount: z.ZodInt;
    skippedCount: z.ZodInt;
    totalCount: z.ZodInt;
    updatedCount: z.ZodInt;
}, z.core.$strip>;
type TeamRelationshipImportOutcomeDefinition = z.infer<typeof TeamRelationshipImportOutcomeSchemaDefinition>;
export interface TeamRelationshipImportOutcomeSchemaInput extends z.input<typeof TeamRelationshipImportOutcomeSchemaDefinition> {
}
/**
 * @openapiSchema TeamRelationshipImportOutcome
 * @contractShape team.relationship-import-outcome
 * @contractRole canonical
 */
export declare const TeamRelationshipImportOutcomeSchema: z.ZodType<TeamRelationshipImportOutcomeDefinition, TeamRelationshipImportOutcomeSchemaInput>;
export type TeamRelationshipImportOutcome = z.infer<typeof TeamRelationshipImportOutcomeSchema>;
export {};
