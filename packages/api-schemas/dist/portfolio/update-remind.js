// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateRemindSchemaDefinition = z.object({
    note: z.string().max(2000).nullish(),
    recipientId: z.array(z.uuid()),
});
/**
 * @openapiSchema PortfolioUpdateRemindInput
 * @endpoint POST /v1/portfolio-updates/{updateId}/remind
 * @contractShape portfolio.update-remind
 * @contractRole canonical
 */
export const PortfolioUpdateRemindSchema = PortfolioUpdateRemindSchemaDefinition;
//# sourceMappingURL=update-remind.js.map