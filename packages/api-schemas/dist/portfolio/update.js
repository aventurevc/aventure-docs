// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateProgressSummarySchema } from "./update-progress-summary.js";
import { TeamRequestChecklistSlotSchema } from "../team/request-checklist-slot.js";
import { VaultFileRequestStatusSchema } from "../vault/file-request-status.js";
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
    slot: z.array(TeamRequestChecklistSlotSchema),
    status: VaultFileRequestStatusSchema,
    summary: PortfolioUpdateProgressSummarySchema,
    tableId: z.uuid().nullish(),
    teamId: z.uuid(),
    title: z.string(),
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * @openapiSchema PortfolioUpdate
 * @contractShape portfolio.update
 * @contractRole canonical
 */
export const PortfolioUpdateSchema = PortfolioUpdateSchemaDefinition;
