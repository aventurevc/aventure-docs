// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateMutationSchemaDefinition = z.object({
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    expectedUpdatedAt: z.iso.datetime({ offset: true }).nullish(),
    instructions: z.string().max(4000).nullish(),
    overdueReminderIntervalDay: z.int().min(1).max(60).nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    reminderOffsetDay: z.int().min(1).max(60).nullish(),
    replyToEmail: z.email().max(320).nullish(),
    senderName: z.string().max(120).nullish(),
    senderTitle: z.string().max(120).nullish(),
    /** Lifecycle state of a private workspace file request */
    status: z.enum(["ACTIVE", "CLOSED", "REVOKED"]).nullish(),
    title: z.string().max(255).nullish(),
});
/**
 * @openapiSchema PortfolioUpdateMutation
 * @endpoint PATCH /v1/portfolio-updates/{updateId}
 * @contractShape portfolio.update-mutation
 * @contractRole canonical
 */
export const PortfolioUpdateMutationSchema = PortfolioUpdateMutationSchemaDefinition;
//# sourceMappingURL=update-mutation.js.map