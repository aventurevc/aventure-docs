// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioCompanyBatchDispositionSchema } from "./company-batch-disposition.js";
const PortfolioCompanyBatchEntryOutcomeSchemaDefinition = z.object({
    companyEntityId: z.uuid().nullish(),
    disposition: PortfolioCompanyBatchDispositionSchema,
    index: z.int(),
    message: z.string().nullish(),
    name: z.string(),
    normalizedDomain: z.string().nullish(),
    portfolioCompanyId: z.uuid().nullish(),
});
/**
 * @openapiSchema PortfolioCompanyBatchEntryOutcome
 * @endpoint POST /v1/teams/{teamId}/portfolio/batch
 * @usedBySchema PortfolioCompanyBatchOutcomeSchema
 * @contractShape portfolio.company-batch-entry-outcome
 * @contractRole canonical
 */
export const PortfolioCompanyBatchEntryOutcomeSchema = PortfolioCompanyBatchEntryOutcomeSchemaDefinition;
//# sourceMappingURL=company-batch-entry-outcome.js.map