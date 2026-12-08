// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateSendOutcomeSchemaDefinition = z.object({
    enqueuedCount: z.int(),
    launchedAt: z.iso.datetime({ offset: true }).nullish(),
    skippedCount: z.int(),
    updateId: z.uuid(),
});
/**
 * @openapiSchema PortfolioUpdateSendOutcome
 * @endpoint POST /v1/portfolio-updates/{updateId}/remind
 * @endpoint POST /v1/portfolio-updates/{updateId}/send
 * @contractShape portfolio.update-send-outcome
 * @contractRole canonical
 */
export const PortfolioUpdateSendOutcomeSchema = PortfolioUpdateSendOutcomeSchemaDefinition;
//# sourceMappingURL=update-send-outcome.js.map