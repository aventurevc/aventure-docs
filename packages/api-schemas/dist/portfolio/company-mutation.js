// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipStatusSchema } from "../team/relationship-status.js";
const PortfolioCompanyMutationSchemaDefinition = z.object({
    cohort: z.string().max(120).nullish(),
    expectedRevision: z.int().nullish(),
    name: z.string().max(200).nullish(),
    notes: z.string().max(4000).nullish(),
    ownerUserId: z.uuid().nullish(),
    stage: z.string().max(80).nullish(),
    status: TeamRelationshipStatusSchema.nullish(),
    website: z.string().max(2048).nullish(),
});
/**
 * @openapiSchema PortfolioCompanyMutation
 * @contractShape portfolio.company-mutation
 * @contractRole canonical
 */
export const PortfolioCompanyMutationSchema = PortfolioCompanyMutationSchemaDefinition;
