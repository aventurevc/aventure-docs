// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateSendPreviewTargetSchemaDefinition = z.object({
    companyName: z.string(),
    contactName: z.string(),
    email: z.string(),
    recipientId: z.uuid(),
    skippedReason: z.string().nullish(),
});
/**
 * @openapiSchema PortfolioUpdateSendPreviewTarget
 * @endpoint GET /v1/portfolio-updates/{updateId}/preview
 * @usedBySchema PortfolioUpdateSendPreviewSchema
 * @contractShape portfolio.update-send-preview-target
 * @contractRole canonical
 */
export const PortfolioUpdateSendPreviewTargetSchema = PortfolioUpdateSendPreviewTargetSchemaDefinition;
//# sourceMappingURL=update-send-preview-target.js.map