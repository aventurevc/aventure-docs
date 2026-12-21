// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipImportDispositionSchema } from "./relationship-import-disposition.js";
const TeamRelationshipImportEntryOutcomeSchemaDefinition = z.object({
    companyEntityId: z.uuid().nullish(),
    disposition: TeamRelationshipImportDispositionSchema,
    index: z.int(),
    message: z.string().nullish(),
    name: z.string(),
    normalizedDomain: z.string().nullish(),
    portfolioCompanyId: z.uuid().nullish(),
});
/**
 * Resolution result for one relationship import entry.
 *
 * @openapiSchema TeamRelationshipImportEntryOutcome
 * @contractShape team.relationship-import-entry-outcome
 * @contractRole canonical
 */
export const TeamRelationshipImportEntryOutcomeSchema = TeamRelationshipImportEntryOutcomeSchemaDefinition;
/**
 * @deprecated Use TeamRelationshipImportEntryOutcomeSchema instead.
 * @openapiSchema TeamRelationshipImportEntryOutcome
 * @contractShape team.relationship-import-entry-outcome
 * @contractRole projection
 */
export { TeamRelationshipImportEntryOutcomeSchema as PortfolioCompanyBatchEntryOutcomeSchema, };
