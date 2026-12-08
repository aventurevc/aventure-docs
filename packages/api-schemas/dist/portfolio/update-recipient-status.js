// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateRecipientStatusSchemaKnownMembers = z.enum([
    "NOT_STARTED",
    "IN_PROGRESS",
    "SUBMITTED",
    "APPROVED",
    "REVISION_REQUESTED",
]);
/**
 * Current progress and review state of one portfolio company's update.
 *
 * @openapiSchema PortfolioUpdateRecipientStatus
 * @endpoint GET /v1/incoming-updates
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/portfolio-updates/{updateId}/recipients
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint POST /v1/portfolio-updates/{updateId}/recipients
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @usedBySchema IncomingUpdateDetailSchema
 * @usedBySchema IncomingUpdateSchema
 * @usedBySchema PortfolioUpdateRecipientSchema
 * @contractShape portfolio.update-recipient-status
 * @contractRole canonical
 */
export const PortfolioUpdateRecipientStatusSchema = Object.assign(z.union([PortfolioUpdateRecipientStatusSchemaKnownMembers, z.string()]), { enum: PortfolioUpdateRecipientStatusSchemaKnownMembers.enum });
//# sourceMappingURL=update-recipient-status.js.map