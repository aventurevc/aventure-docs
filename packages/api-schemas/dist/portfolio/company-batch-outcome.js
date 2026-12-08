// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioCompanyBatchEntryOutcomeSchema } from "./company-batch-entry-outcome.js";
const PortfolioCompanyBatchOutcomeSchemaDefinition = z.object({
    createdCount: z.int(),
    dryRun: z.boolean(),
    entry: z.array(PortfolioCompanyBatchEntryOutcomeSchema),
    invalidCount: z.int(),
    skippedCount: z.int(),
    totalCount: z.int(),
    updatedCount: z.int(),
});
/**
 * @openapiSchema PortfolioCompanyBatchOutcome
 * @endpoint POST /v1/teams/{teamId}/portfolio/batch
 * @contractShape portfolio.company-batch-outcome
 * @contractRole canonical
 */
export const PortfolioCompanyBatchOutcomeSchema = PortfolioCompanyBatchOutcomeSchemaDefinition;
//# sourceMappingURL=company-batch-outcome.js.map