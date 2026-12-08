// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioContactSchemaDefinition = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    email: z.string(),
    id: z.uuid(),
    isPrimary: z.boolean(),
    latestEmailStatus: z.string().nullish(),
    name: z.string(),
    portfolioCompanyId: z.uuid(),
    roleTitle: z.string().nullish(),
    updatedAt: z.iso.datetime({ offset: true }),
    userId: z.uuid().nullish(),
});
/**
 * @openapiSchema PortfolioContact
 * @endpoint GET /v1/portfolio-companies/{portfolioCompanyId}
 * @endpoint GET /v1/teams/{teamId}/portfolio
 * @endpoint POST /v1/portfolio-companies/{portfolioCompanyId}/contacts
 * @endpoint POST /v1/teams/{teamId}/portfolio
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}/contacts/{contactId}
 * @usedBySchema PortfolioCompanySchema
 * @contractShape portfolio.contact
 * @contractRole canonical
 */
export const PortfolioContactSchema = PortfolioContactSchemaDefinition;
//# sourceMappingURL=contact.js.map