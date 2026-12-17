// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestInlineRecipientSchema } from "./request-inline-recipient.js";
import { TeamRequestModeSchema } from "./request-mode.js";
import { TeamRequestSlotMutationSchema } from "./request-slot-mutation.js";
import { VaultTableColumnInputSchema } from "../vault/table-column-input.js";
const TeamRequestCreateSchemaDefinition = z.object({
    /** File extensions accepted for uploads. Defaults to empty, accepting every supported type. */
    allowedExtension: z.array(z.string()).max(50).optional(),
    /** Inline structured form questions to create a backing table when tableId is omitted. */
    column: z.array(VaultTableColumnInputSchema).optional(),
    /** Optional default ISO-4217 currency code when creating inline form columns. */
    defaultCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    folderId: z.uuid().nullish(),
    /** Also enroll every active team relationship. Defaults to false. */
    includeAllActive: z.boolean().optional(),
    /** Inline recipients to enroll as relationships and request assignees. Defaults to empty. */
    inlineRecipient: z.array(TeamRequestInlineRecipientSchema).max(250).optional(),
    instructions: z.string().max(4000).nullish(),
    maxFileBytes: z.number().int().nullish(),
    maxSubmissions: z.int().nullish(),
    /** Delivery modality (`OPEN_LINK` or `RECIPIENT_CAMPAIGN`). Defaults to `RECIPIENT_CAMPAIGN`. */
    mode: TeamRequestModeSchema.optional(),
    overdueReminderIntervalDay: z.int().min(1).max(60).nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    /** Team relationships to enroll as request recipients. Defaults to empty. */
    relationshipId: z.array(z.uuid()).max(2000).optional(),
    reminderOffsetDay: z.int().min(1).max(60).nullish(),
    replyToEmail: z.email().max(320).nullish(),
    /** Require an emailed one-time code before external submission. Defaults to false. */
    requiresEmailOtp: z.boolean().optional(),
    roomId: z.uuid().nullish(),
    senderName: z.string().max(120).nullish(),
    senderTitle: z.string().max(120).nullish(),
    /** Deliverable FILE or URL slots the recipient fulfills. Defaults to empty. */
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
