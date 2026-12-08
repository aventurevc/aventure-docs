// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioCompanyStatusSchema } from "./company-status.js";
import { PortfolioContactSchema } from "./contact.js";
const PortfolioCompanySchemaDefinition = z.object({
    cohort: z.string().nullish(),
    companyEntityId: z.uuid().nullish(),
    contact: z.array(PortfolioContactSchema),
    createdAt: z.iso.datetime({ offset: true }),
    entityLogoPath: z.string().nullish(),
    entityPublicPath: z.string().nullish(),
    hasBouncedContact: z.boolean(),
    id: z.uuid(),
    name: z.string(),
    notes: z.string().nullish(),
    ownerUserId: z.uuid().nullish(),
    revision: z.int(),
    stage: z.string().nullish(),
    status: PortfolioCompanyStatusSchema,
    teamId: z.uuid(),
    updatedAt: z.iso.datetime({ offset: true }),
    website: z.string().nullish(),
});
/**
 * @openapiSchema PortfolioCompany
 * @endpoint GET /v1/portfolio-companies/{portfolioCompanyId}
 * @endpoint GET /v1/teams/{teamId}/portfolio
 * @endpoint POST /v1/teams/{teamId}/portfolio
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}
 * @contractShape portfolio.company
 * @contractRole canonical
 */
export const PortfolioCompanySchema = PortfolioCompanySchemaDefinition;
//# sourceMappingURL=company.js.map