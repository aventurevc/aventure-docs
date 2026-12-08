// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateReviewDecisionSchema } from "./update-review-decision.js";
const PortfolioUpdateReviewSchemaDefinition = z.object({
    decision: PortfolioUpdateReviewDecisionSchema,
    expectedRevision: z.int().nullish(),
    reviewNote: z.string().max(2000).nullish(),
});
/**
 * @openapiSchema PortfolioUpdateReviewInput
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @contractShape portfolio.update-review
 * @contractRole canonical
 */
export const PortfolioUpdateReviewSchema = PortfolioUpdateReviewSchemaDefinition;
//# sourceMappingURL=update-review.js.map