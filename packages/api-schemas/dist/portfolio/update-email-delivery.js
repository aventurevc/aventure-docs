// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateEmailStatusSchema } from "./update-email-status.js";
import { PortfolioUpdateEmailTypeSchema } from "./update-email-type.js";
const PortfolioUpdateEmailDeliverySchemaDefinition = z.object({
    bouncedAt: z.iso.datetime({ offset: true }).nullish(),
    companyName: z.string(),
    createdAt: z.iso.datetime({ offset: true }),
    emailType: PortfolioUpdateEmailTypeSchema,
    failureReason: z.string().nullish(),
    id: z.uuid(),
    recipientContactId: z.uuid(),
    recipientId: z.uuid(),
    sentAt: z.iso.datetime({ offset: true }).nullish(),
    status: PortfolioUpdateEmailStatusSchema,
    subject: z.string(),
    toEmail: z.string(),
});
/**
 * @openapiSchema PortfolioUpdateEmailDelivery
 * @endpoint GET /v1/portfolio-updates/{updateId}/emails
 * @contractShape portfolio.update-email-delivery
 * @contractRole canonical
 */
export const PortfolioUpdateEmailDeliverySchema = PortfolioUpdateEmailDeliverySchemaDefinition;
//# sourceMappingURL=update-email-delivery.js.map