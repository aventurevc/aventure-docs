// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateSendPreviewTargetSchema } from "./update-send-preview-target.js";
const PortfolioUpdateSendPreviewSchemaDefinition = z.object({
    deliverableCount: z.int(),
    sampleBody: z.string(),
    sampleSubject: z.string(),
    skippedCount: z.int(),
    target: z.array(PortfolioUpdateSendPreviewTargetSchema),
    updateId: z.uuid(),
    warning: z.array(z.string()),
});
/**
 * @openapiSchema PortfolioUpdateSendPreview
 * @endpoint GET /v1/portfolio-updates/{updateId}/preview
 * @contractShape portfolio.update-send-preview
 * @contractRole canonical
 */
export const PortfolioUpdateSendPreviewSchema = PortfolioUpdateSendPreviewSchemaDefinition;
//# sourceMappingURL=update-send-preview.js.map