// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipContactCreateSchema } from "../team/relationship-contact-create.js";
import { TeamRelationshipStatusSchema } from "../team/relationship-status.js";
const PortfolioCompanyCreateSchemaDefinition = z.object({
    cohort: z.string().max(120).nullish(),
    contact: z.array(TeamRelationshipContactCreateSchema),
    creationKey: z.uuid().nullish(),
    name: z.string().max(200),
    notes: z.string().max(4000).nullish(),
    ownerUserId: z.uuid().nullish(),
    stage: z.string().max(80).nullish(),
    status: TeamRelationshipStatusSchema,
    website: z.string().max(2048).nullish(),
});
/**
 * @openapiSchema PortfolioCompanyCreate
 * @contractShape portfolio.company-create
 * @contractRole canonical
 */
export const PortfolioCompanyCreateSchema = PortfolioCompanyCreateSchemaDefinition;
