import { z } from "zod/v4";
declare const PortfolioCompanyBatchOutcomeSchemaDefinition: z.ZodObject<{
    createdCount: z.ZodInt;
    dryRun: z.ZodBoolean;
    entry: z.ZodArray<z.ZodType<{
        companyEntityId?: string | null | undefined;
        disposition: string;
        index: number;
        message?: string | null | undefined;
        name: string;
        normalizedDomain?: string | null | undefined;
        portfolioCompanyId?: string | null | undefined;
    }, import("./company-batch-entry-outcome.ts").PortfolioCompanyBatchEntryOutcomeSchemaInput, z.core.$ZodTypeInternals<{
        companyEntityId?: string | null | undefined;
        disposition: string;
        index: number;
        message?: string | null | undefined;
        name: string;
        normalizedDomain?: string | null | undefined;
        portfolioCompanyId?: string | null | undefined;
    }, import("./company-batch-entry-outcome.ts").PortfolioCompanyBatchEntryOutcomeSchemaInput>>>;
    invalidCount: z.ZodInt;
    skippedCount: z.ZodInt;
    totalCount: z.ZodInt;
    updatedCount: z.ZodInt;
}, z.core.$strip>;
type PortfolioCompanyBatchOutcomeDefinition = z.infer<typeof PortfolioCompanyBatchOutcomeSchemaDefinition>;
export interface PortfolioCompanyBatchOutcomeSchemaInput extends z.input<typeof PortfolioCompanyBatchOutcomeSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioCompanyBatchOutcome
 * @endpoint POST /v1/teams/{teamId}/portfolio/batch
 * @contractShape portfolio.company-batch-outcome
 * @contractRole canonical
 */
export declare const PortfolioCompanyBatchOutcomeSchema: z.ZodType<PortfolioCompanyBatchOutcomeDefinition, PortfolioCompanyBatchOutcomeSchemaInput>;
export type PortfolioCompanyBatchOutcome = z.infer<typeof PortfolioCompanyBatchOutcomeSchema>;
export {};
//# sourceMappingURL=company-batch-outcome.d.ts.map