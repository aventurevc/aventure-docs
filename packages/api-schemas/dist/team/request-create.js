// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestInlineRecipientSchema } from "./request-inline-recipient.js";
import { TeamRequestModeSchema } from "./request-mode.js";
import { TeamRequestSlotMutationSchema } from "./request-slot-mutation.js";
const TeamRequestCreateSchemaDefinition = z.object({
    allowedExtension: z.array(z.string()).max(50),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    folderId: z.uuid().nullish(),
    includeAllActive: z.boolean(),
    inlineRecipient: z.array(TeamRequestInlineRecipientSchema).max(250),
    instructions: z.string().max(4000).nullish(),
    maxFileBytes: z.number().int().nullish(),
    maxSubmissions: z.int().nullish(),
    mode: TeamRequestModeSchema,
    overdueReminderIntervalDay: z.int().min(1).max(60).nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    relationshipId: z.array(z.uuid()).max(2000),
    reminderOffsetDay: z.int().min(1).max(60).nullish(),
    replyToEmail: z.email().max(320).nullish(),
    requiresEmailOtp: z.boolean(),
    roomId: z.uuid().nullish(),
    senderName: z.string().max(120).nullish(),
    senderTitle: z.string().max(120).nullish(),
    slot: z.array(TeamRequestSlotMutationSchema).max(100),
    tableId: z.uuid().nullish(),
    title: z.string().max(255),
});
/**
 * @openapiSchema TeamRequestCreate
 * @contractShape team.request-create
 * @contractRole canonical
 */
export const TeamRequestCreateSchema = TeamRequestCreateSchemaDefinition;
