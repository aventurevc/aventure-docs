// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioCompanyBatchEntrySchema } from "./company-batch-entry.js";
const PortfolioCompanyBatchImportSchemaDefinition = z.object({
    dryRun: z.boolean(),
    entry: z.array(PortfolioCompanyBatchEntrySchema),
    updateExisting: z.boolean(),
});
/**
 * @openapiSchema PortfolioCompanyBatchImport
 * @contractShape portfolio.company-batch-import
 * @contractRole canonical
 */
export const PortfolioCompanyBatchImportSchema = PortfolioCompanyBatchImportSchemaDefinition;
