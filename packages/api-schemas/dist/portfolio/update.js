// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateProgressSummarySchema } from "./update-progress-summary.js";
import { PortfolioUpdateSlotSchema } from "./update-slot.js";
import { VaultTableColumnSchema } from "../vault/table-column.js";
const PortfolioUpdateSchemaDefinition = z.object({
    closedAt: z.iso.datetime({ offset: true }).nullish(),
    column: z.array(VaultTableColumnSchema),
    createdAt: z.iso.datetime({ offset: true }),
    defaultCurrency: z.string().nullish(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    id: z.uuid(),
    instructions: z.string().nullish(),
    launchedAt: z.iso.datetime({ offset: true }).nullish(),
    overdueReminderIntervalDay: z.int().nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    reminderOffsetDay: z.int().nullish(),
    replyToEmail: z.string().nullish(),
    roomId: z.uuid().nullish(),
    senderName: z.string().nullish(),
    senderTitle: z.string().nullish(),
    slot: z.array(PortfolioUpdateSlotSchema),
    /** Lifecycle state of a private workspace file request */
    status: z.enum(["ACTIVE", "CLOSED", "REVOKED"]),
    summary: PortfolioUpdateProgressSummarySchema,
    tableId: z.uuid().nullish(),
    teamId: z.uuid(),
    title: z.string(),
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * @openapiSchema PortfolioUpdate
 * @endpoint GET /v1/portfolio-updates/{updateId}
 * @endpoint GET /v1/teams/{teamId}/portfolio-updates
 * @endpoint POST /v1/teams/{teamId}/portfolio-updates
 * @endpoint PATCH /v1/portfolio-updates/{updateId}
 * @contractShape portfolio.update
 * @contractRole canonical
 */
export const PortfolioUpdateSchema = PortfolioUpdateSchemaDefinition;
//# sourceMappingURL=update.js.map