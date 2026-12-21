// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipImportEntryOutcomeSchema } from "../team/relationship-import-entry-outcome.js";
const PortfolioCompanyBatchOutcomeSchemaDefinition = z.object({
    createdCount: z.int(),
    dryRun: z.boolean(),
    entry: z.array(TeamRelationshipImportEntryOutcomeSchema),
    invalidCount: z.int(),
    skippedCount: z.int(),
    totalCount: z.int(),
    updatedCount: z.int(),
});
/**
 * @openapiSchema PortfolioCompanyBatchOutcome
 * @contractShape portfolio.company-batch-outcome
 * @contractRole canonical
 */
export const PortfolioCompanyBatchOutcomeSchema = PortfolioCompanyBatchOutcomeSchemaDefinition;
