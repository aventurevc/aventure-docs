// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestAttachmentSchema } from "../team/request-attachment.js";
import { TeamRequestChecklistSlotSchema } from "../team/request-checklist-slot.js";
import { TeamRequestRecipientContactSchema } from "../team/request-recipient-contact.js";
import { TeamRequestRecipientStatusSchema } from "../team/request-recipient-status.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
import { VaultTableColumnSchema } from "../vault/table-column.js";
const RequestPortalDetailSchemaDefinition = z.object({
    attachment: z.array(TeamRequestAttachmentSchema),
    column: z.array(VaultTableColumnSchema),
    companyName: z.string(),
    companyWebsite: z.string().nullish(),
    contact: z.array(TeamRequestRecipientContactSchema),
    defaultCurrency: z.string().nullish(),
    draftValue: z.record(z.string(), VaultTableCellValueSchema),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    instructions: z.string().nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    priorValue: z.record(z.string(), VaultTableCellValueSchema),
    recipientId: z.uuid(),
    replyToEmail: z.string().nullish(),
    reportingCurrency: z.string().nullish(),
    requesterLogoPath: z.string().nullish(),
    requesterName: z.string(),
    reviewNote: z.string().nullish(),
    revision: z.int(),
    senderName: z.string().nullish(),
    senderTitle: z.string().nullish(),
    slot: z.array(TeamRequestChecklistSlotSchema),
    status: TeamRequestRecipientStatusSchema,
    submittedValue: z.record(z.string(), VaultTableCellValueSchema),
    tableId: z.uuid().nullish(),
    title: z.string(),
    updateId: z.uuid(),
});
/**
 * @openapiSchema RequestPortalDetail
 * @contractShape request.portal-detail
 * @contractRole canonical
 */
export const RequestPortalDetailSchema = RequestPortalDetailSchemaDefinition;
