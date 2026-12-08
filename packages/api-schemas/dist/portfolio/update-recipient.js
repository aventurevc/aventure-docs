// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateRecipientStatusSchema } from "./update-recipient-status.js";
const PortfolioUpdateRecipientSchemaDefinition = z.object({
    companyName: z.string(),
    companyWebsite: z.string().nullish(),
    fileRequestId: z.uuid(),
    firstViewedAt: z.iso.datetime({ offset: true }).nullish(),
    hasBouncedEmail: z.boolean(),
    id: z.uuid(),
    lastReminderSentAt: z.iso.datetime({ offset: true }).nullish(),
    portfolioCompanyId: z.uuid(),
    reminderCount: z.int(),
    reportingCurrency: z.string().nullish(),
    reviewedAt: z.iso.datetime({ offset: true }).nullish(),
    revision: z.int(),
    status: PortfolioUpdateRecipientStatusSchema,
    submittedAt: z.iso.datetime({ offset: true }).nullish(),
});
/**
 * @openapiSchema PortfolioUpdateRecipient
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/portfolio-updates/{updateId}/recipients
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint POST /v1/portfolio-updates/{updateId}/recipients
 * @usedBySchema PortfolioUpdateRecipientDetailSchema
 * @contractShape portfolio.update-recipient
 * @contractRole canonical
 */
export const PortfolioUpdateRecipientSchema = PortfolioUpdateRecipientSchemaDefinition;
//# sourceMappingURL=update-recipient.js.map