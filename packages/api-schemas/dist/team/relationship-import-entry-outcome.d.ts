import { z } from "zod/v4";
declare const TeamRelationshipImportEntryOutcomeSchemaDefinition: z.ZodObject<{
    companyEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    disposition: z.ZodUnion<readonly [z.ZodEnum<{
        CREATED: "CREATED";
        INVALID: "INVALID";
        MATCHED_EXISTING: "MATCHED_EXISTING";
        SKIPPED_DUPLICATE: "SKIPPED_DUPLICATE";
        UPDATED: "UPDATED";
        WOULD_CREATE: "WOULD_CREATE";
        WOULD_UPDATE: "WOULD_UPDATE";
    }>, z.ZodString]> & {
        enum: {
            CREATED: "CREATED";
            INVALID: "INVALID";
            MATCHED_EXISTING: "MATCHED_EXISTING";
            SKIPPED_DUPLICATE: "SKIPPED_DUPLICATE";
            UPDATED: "UPDATED";
            WOULD_CREATE: "WOULD_CREATE";
            WOULD_UPDATE: "WOULD_UPDATE";
        };
    };
    index: z.ZodInt;
    message: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    normalizedDomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    portfolioCompanyId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type TeamRelationshipImportEntryOutcomeDefinition = z.infer<typeof TeamRelationshipImportEntryOutcomeSchemaDefinition>;
export interface TeamRelationshipImportEntryOutcomeSchemaInput extends z.input<typeof TeamRelationshipImportEntryOutcomeSchemaDefinition> {
}
/**
 * Resolution result for one relationship import entry.
 *
 * @openapiSchema TeamRelationshipImportEntryOutcome
 * @contractShape team.relationship-import-entry-outcome
 * @contractRole canonical
 */
export declare const TeamRelationshipImportEntryOutcomeSchema: z.ZodType<TeamRelationshipImportEntryOutcomeDefinition, TeamRelationshipImportEntryOutcomeSchemaInput>;
export type TeamRelationshipImportEntryOutcome = z.infer<typeof TeamRelationshipImportEntryOutcomeSchema>;
/**
 * @deprecated Use TeamRelationshipImportEntryOutcomeSchema instead.
 * @openapiSchema TeamRelationshipImportEntryOutcome
 * @contractShape team.relationship-import-entry-outcome
 * @contractRole projection
 */
export { TeamRelationshipImportEntryOutcomeSchema as PortfolioCompanyBatchEntryOutcomeSchema, type TeamRelationshipImportEntryOutcome as PortfolioCompanyBatchEntryOutcome, type TeamRelationshipImportEntryOutcomeSchemaInput as PortfolioCompanyBatchEntryOutcomeSchemaInput, };
