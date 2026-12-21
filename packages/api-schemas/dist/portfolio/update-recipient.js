// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestRecipientStatusSchema } from "../team/request-recipient-status.js";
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
    status: TeamRequestRecipientStatusSchema,
    submittedAt: z.iso.datetime({ offset: true }).nullish(),
});
/**
 * @openapiSchema PortfolioUpdateRecipient
 * @contractShape portfolio.update-recipient
 * @contractRole canonical
 */
export const PortfolioUpdateRecipientSchema = PortfolioUpdateRecipientSchemaDefinition;
