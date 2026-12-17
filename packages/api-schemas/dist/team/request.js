// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateProgressSummarySchema } from "../portfolio/update-progress-summary.js";
import { TeamRequestModeSchema } from "./request-mode.js";
import { TeamRequestSlotSchema } from "./request-slot.js";
import { VaultFileRequestStatusSchema } from "../vault/file-request-status.js";
import { VaultTableColumnSchema } from "../vault/table-column.js";
const TeamRequestSchemaDefinition = z.object({
    allowedExtension: z.array(z.string()),
    closedAt: z.iso.datetime({ offset: true }).nullish(),
    column: z.array(VaultTableColumnSchema),
    createdAt: z.iso.datetime({ offset: true }),
    defaultCurrency: z.string().nullish(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    folderId: z.uuid().nullish(),
    id: z.uuid(),
    instructions: z.string().nullish(),
    launchedAt: z.iso.datetime({ offset: true }).nullish(),
    linkId: z.uuid().nullish(),
    maxFileBytes: z.number().int().nullish(),
    maxSubmissions: z.int().nullish(),
    mode: TeamRequestModeSchema,
    overdueReminderIntervalDay: z.int().nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    reminderOffsetDay: z.int().nullish(),
    replyToEmail: z.string().nullish(),
    requiresEmailOtp: z.boolean(),
    revokedAt: z.iso.datetime({ offset: true }).nullish(),
    roomId: z.uuid().nullish(),
    senderName: z.string().nullish(),
    senderTitle: z.string().nullish(),
    shareToken: z.string().nullish(),
    /** Shareable URL for this request when a self-onboarding or upload link is active. */
    shareUrl: z.string().nullish(),
    slot: z.array(TeamRequestSlotSchema),
    status: VaultFileRequestStatusSchema,
    submissionCount: z.int(),
    summary: PortfolioUpdateProgressSummarySchema.nullish(),
    tableId: z.uuid().nullish(),
    teamId: z.uuid(),
    title: z.string(),
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * @openapiSchema TeamRequest
 * @contractShape team.request
 * @contractRole canonical
 */
export const TeamRequestSchema = TeamRequestSchemaDefinition;
