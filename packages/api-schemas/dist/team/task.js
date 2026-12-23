// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateProgressSummarySchema } from "../portfolio/update-progress-summary.js";
import { TeamRequestSlotSchema } from "./request-slot.js";
import { VaultFileRequestStatusSchema } from "../vault/file-request-status.js";
import { VaultTableColumnSchema } from "../vault/table-column.js";
const TeamTaskSchemaDefinition = z.object({
    allowedExtension: z.array(z.string()),
    column: z.array(VaultTableColumnSchema),
    createdAt: z.iso.datetime({ offset: true }),
    defaultCurrency: z.string().nullish(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    entryCount: z.int(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    folderId: z.uuid().nullish(),
    id: z.uuid(),
    instructions: z.string().nullish(),
    linkId: z.uuid().nullish(),
    maxFileBytes: z.number().int().nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    requiresEmailOtp: z.boolean(),
    roomId: z.uuid().nullish(),
    shareToken: z.string().nullish(),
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
 * @openapiSchema TeamTask
 * @contractShape team.task
 * @contractRole canonical
 */
export const TeamTaskSchema = TeamTaskSchemaDefinition;
