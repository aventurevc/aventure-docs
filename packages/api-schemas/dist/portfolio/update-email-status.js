// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateEmailStatusSchemaKnownMembers = z.enum([
    "PENDING",
    "SENT",
    "BOUNCED",
    "SUPPRESSED",
    "FAILED",
]);
/**
 * Tracked delivery outcome for a campaign email.
 *
 * @openapiSchema PortfolioUpdateEmailStatus
 * @endpoint GET /v1/portfolio-updates/{updateId}/emails
 * @usedBySchema PortfolioUpdateEmailDeliverySchema
 * @contractShape portfolio.update-email-status
 * @contractRole canonical
 */
export const PortfolioUpdateEmailStatusSchema = Object.assign(z.union([PortfolioUpdateEmailStatusSchemaKnownMembers, z.string()]), { enum: PortfolioUpdateEmailStatusSchemaKnownMembers.enum });
//# sourceMappingURL=update-email-status.js.map