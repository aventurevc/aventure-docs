// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateSlotInputSchema } from "./update-slot-input.js";
const PortfolioUpdateCreateSchemaDefinition = z.object({
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    includeAllActive: z.boolean(),
    instructions: z.string().max(4000).nullish(),
    overdueReminderIntervalDay: z.int().min(1).max(60).nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    /** Specific portfolio company UUIDs; set includeAllActive=true to target all active companies */
    portfolioCompanyId: z.array(z.uuid()),
    reminderOffsetDay: z.int().min(1).max(60).nullish(),
    replyToEmail: z.email().max(320).nullish(),
    roomId: z.uuid().nullish(),
    senderName: z.string().max(120).nullish(),
    senderTitle: z.string().max(120).nullish(),
    slot: z.array(PortfolioUpdateSlotInputSchema),
    tableId: z.uuid().nullish(),
    title: z.string().max(255),
});
/**
 * @openapiSchema PortfolioUpdateCreate
 * @endpoint POST /v1/teams/{teamId}/portfolio-updates
 * @contractShape portfolio.update-create
 * @contractRole canonical
 */
export const PortfolioUpdateCreateSchema = PortfolioUpdateCreateSchemaDefinition;
//# sourceMappingURL=update-create.js.map