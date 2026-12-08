// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateRecipientAdditionSchemaDefinition = z.object({
    portfolioCompanyId: z.array(z.uuid()),
});
/**
 * @openapiSchema PortfolioUpdateRecipientAddition
 * @endpoint POST /v1/portfolio-updates/{updateId}/recipients
 * @contractShape portfolio.update-recipient-addition
 * @contractRole canonical
 */
export const PortfolioUpdateRecipientAdditionSchema = PortfolioUpdateRecipientAdditionSchemaDefinition;
//# sourceMappingURL=update-recipient-addition.js.map