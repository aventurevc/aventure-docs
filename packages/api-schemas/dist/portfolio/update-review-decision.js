// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateReviewDecisionSchemaKnownMembers = z.enum(["APPROVED", "REVISION_REQUESTED"]);
/**
 * Decision when reviewing a portfolio company's submitted update.
 *
 * @openapiSchema PortfolioUpdateReviewDecision
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @usedBySchema PortfolioUpdateReviewSchema
 * @contractShape portfolio.update-review-decision
 * @contractRole canonical
 */
export const PortfolioUpdateReviewDecisionSchema = Object.assign(z.union([PortfolioUpdateReviewDecisionSchemaKnownMembers, z.string()]), { enum: PortfolioUpdateReviewDecisionSchemaKnownMembers.enum });
//# sourceMappingURL=update-review-decision.js.map