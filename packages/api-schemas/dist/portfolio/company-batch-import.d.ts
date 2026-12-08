import { z } from "zod/v4";
declare const PortfolioCompanyBatchImportSchemaDefinition: z.ZodObject<{
    dryRun: z.ZodBoolean;
    entry: z.ZodArray<z.ZodType<{
        cohort?: string | null | undefined;
        contactEmail?: string | null | undefined;
        contactName?: string | null | undefined;
        contactRoleTitle?: string | null | undefined;
        name: string;
        stage?: string | null | undefined;
        website?: string | null | undefined;
    }, import("./company-batch-entry.ts").PortfolioCompanyBatchEntrySchemaInput, z.core.$ZodTypeInternals<{
        cohort?: string | null | undefined;
        contactEmail?: string | null | undefined;
        contactName?: string | null | undefined;
        contactRoleTitle?: string | null | undefined;
        name: string;
        stage?: string | null | undefined;
        website?: string | null | undefined;
    }, import("./company-batch-entry.ts").PortfolioCompanyBatchEntrySchemaInput>>>;
    updateExisting: z.ZodBoolean;
}, z.core.$strip>;
type PortfolioCompanyBatchImportDefinition = z.infer<typeof PortfolioCompanyBatchImportSchemaDefinition>;
export interface PortfolioCompanyBatchImportSchemaInput extends z.input<typeof PortfolioCompanyBatchImportSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioCompanyBatchImport
 * @endpoint POST /v1/teams/{teamId}/portfolio/batch
 * @contractShape portfolio.company-batch-import
 * @contractRole canonical
 */
export declare const PortfolioCompanyBatchImportSchema: z.ZodType<PortfolioCompanyBatchImportDefinition, PortfolioCompanyBatchImportSchemaInput>;
export type PortfolioCompanyBatchImport = z.infer<typeof PortfolioCompanyBatchImportSchema>;
export {};
//# sourceMappingURL=company-batch-import.d.ts.map