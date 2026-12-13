// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestInlineRecipientSchema } from "./request-inline-recipient.js";
import { TeamRequestModeSchema } from "./request-mode.js";
import { TeamRequestSlotMutationSchema } from "./request-slot-mutation.js";
const TeamRequestCreateSchemaDefinition = z.object({
    /** Open links only: file extensions the link accepts. Defaults to empty, which accepts every supported type; campaigns refuse it. */
    allowedExtension: z.array(z.string()).max(50).optional(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    folderId: z.uuid().nullish(),
    /** Campaigns only: also invite every active team relationship. Defaults to false; open links refuse it. */
    includeAllActive: z.boolean().optional(),
    /** Campaigns only: recipients to add as new relationships and invite. Defaults to empty; open links refuse it. */
    inlineRecipient: z.array(TeamRequestInlineRecipientSchema).max(250).optional(),
    instructions: z.string().max(4000).nullish(),
    maxFileBytes: z.number().int().nullish(),
    maxSubmissions: z.int().nullish(),
    mode: TeamRequestModeSchema,
    overdueReminderIntervalDay: z.int().min(1).max(60).nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    /** Campaigns only: team relationships to invite. Defaults to empty; open links refuse it. */
    relationshipId: z.array(z.uuid()).max(2000).optional(),
    reminderOffsetDay: z.int().min(1).max(60).nullish(),
    replyToEmail: z.email().max(320).nullish(),
    /** Open links only: require an emailed one-time code before an upload. Defaults to false; campaigns refuse it. */
    requiresEmailOtp: z.boolean().optional(),
    roomId: z.uuid().nullish(),
    senderName: z.string().max(120).nullish(),
    senderTitle: z.string().max(120).nullish(),
    /** Checklist slots the recipient fills in. Defaults to empty. */
    slot: z.array(TeamRequestSlotMutationSchema).max(100).optional(),
    tableId: z.uuid().nullish(),
    title: z.string().max(255),
});
/**
 * @openapiSchema TeamRequestCreate
 * @contractShape team.request-create
 * @contractRole canonical
 */
export const TeamRequestCreateSchema = TeamRequestCreateSchemaDefinition;
