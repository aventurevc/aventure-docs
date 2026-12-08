// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateEmailTypeSchemaKnownMembers = z.enum([
    "INITIAL",
    "REMINDER",
    "OVERDUE",
    "REVISION_REQUESTED",
    "INVITE",
    "CONFIRMATION",
]);
/**
 * Category of email sent for a portfolio update campaign.
 *
 * @openapiSchema PortfolioUpdateEmailType
 * @endpoint GET /v1/portfolio-updates/{updateId}/emails
 * @usedBySchema PortfolioUpdateEmailDeliverySchema
 * @contractShape portfolio.update-email-type
 * @contractRole canonical
 */
export const PortfolioUpdateEmailTypeSchema = Object.assign(z.union([PortfolioUpdateEmailTypeSchemaKnownMembers, z.string()]), { enum: PortfolioUpdateEmailTypeSchemaKnownMembers.enum });
//# sourceMappingURL=update-email-type.js.map