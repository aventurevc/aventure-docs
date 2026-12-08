// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioCompanyBatchEntrySchemaDefinition = z.object({
    cohort: z.string().max(120).nullish(),
    contactEmail: z.string().max(320).nullish(),
    contactName: z.string().max(200).nullish(),
    contactRoleTitle: z.string().max(120).nullish(),
    name: z.string().max(200),
    stage: z.string().max(80).nullish(),
    website: z.string().max(2048).nullish(),
});
/**
 * @openapiSchema PortfolioCompanyBatchEntry
 * @endpoint POST /v1/teams/{teamId}/portfolio/batch
 * @usedBySchema PortfolioCompanyBatchImportSchema
 * @contractShape portfolio.company-batch-entry
 * @contractRole canonical
 */
export const PortfolioCompanyBatchEntrySchema = PortfolioCompanyBatchEntrySchemaDefinition;
//# sourceMappingURL=company-batch-entry.js.map