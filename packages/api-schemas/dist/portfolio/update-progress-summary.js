// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateProgressSummarySchemaDefinition = z.object({
    approvedCount: z.int(),
    bouncedEmailCount: z.int(),
    inProgressCount: z.int(),
    notStartedCount: z.int(),
    revisionRequestedCount: z.int(),
    submittedCount: z.int(),
    totalCount: z.int(),
});
/**
 * @openapiSchema PortfolioUpdateProgressSummary
 * @contractShape portfolio.update-progress-summary
 * @contractRole canonical
 */
export const PortfolioUpdateProgressSummarySchema = PortfolioUpdateProgressSummarySchemaDefinition;
