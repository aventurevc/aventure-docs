// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioCompanyStatusSchema } from "./company-status.js";
import { PortfolioContactCreateSchema } from "./contact-create.js";
const PortfolioCompanyCreateSchemaDefinition = z.object({
    cohort: z.string().max(120).nullish(),
    contact: z.array(PortfolioContactCreateSchema),
    creationKey: z.uuid().nullish(),
    name: z.string().max(200),
    notes: z.string().max(4000).nullish(),
    ownerUserId: z.uuid().nullish(),
    stage: z.string().max(80).nullish(),
    status: PortfolioCompanyStatusSchema,
    website: z.string().max(2048).nullish(),
});
/**
 * @openapiSchema PortfolioCompanyCreate
 * @endpoint POST /v1/teams/{teamId}/portfolio
 * @contractShape portfolio.company-create
 * @contractRole canonical
 */
export const PortfolioCompanyCreateSchema = PortfolioCompanyCreateSchemaDefinition;
//# sourceMappingURL=company-create.js.map