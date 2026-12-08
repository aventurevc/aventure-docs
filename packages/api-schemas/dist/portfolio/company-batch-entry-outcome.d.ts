import { z } from "zod/v4";
declare const PortfolioCompanyBatchEntryOutcomeSchemaDefinition: z.ZodObject<{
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
type PortfolioCompanyBatchEntryOutcomeDefinition = z.infer<typeof PortfolioCompanyBatchEntryOutcomeSchemaDefinition>;
export interface PortfolioCompanyBatchEntryOutcomeSchemaInput extends z.input<typeof PortfolioCompanyBatchEntryOutcomeSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioCompanyBatchEntryOutcome
 * @endpoint POST /v1/teams/{teamId}/portfolio/batch
 * @usedBySchema PortfolioCompanyBatchOutcomeSchema
 * @contractShape portfolio.company-batch-entry-outcome
 * @contractRole canonical
 */
export declare const PortfolioCompanyBatchEntryOutcomeSchema: z.ZodType<PortfolioCompanyBatchEntryOutcomeDefinition, PortfolioCompanyBatchEntryOutcomeSchemaInput>;
export type PortfolioCompanyBatchEntryOutcome = z.infer<typeof PortfolioCompanyBatchEntryOutcomeSchema>;
export {};
//# sourceMappingURL=company-batch-entry-outcome.d.ts.map