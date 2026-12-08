// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioContactMutationSchemaDefinition = z.object({
    email: z.email().max(320).nullish(),
    isPrimary: z.boolean().nullish(),
    name: z.string().max(200).nullish(),
    roleTitle: z.string().max(120).nullish(),
});
/**
 * @openapiSchema PortfolioContactMutation
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}/contacts/{contactId}
 * @contractShape portfolio.contact-mutation
 * @contractRole canonical
 */
export const PortfolioContactMutationSchema = PortfolioContactMutationSchemaDefinition;
//# sourceMappingURL=contact-mutation.js.map