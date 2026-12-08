// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateAttachmentSchema } from "../portfolio/update-attachment.js";
import { PortfolioUpdateRecipientContactSchema } from "../portfolio/update-recipient-contact.js";
import { PortfolioUpdateRecipientStatusSchema } from "../portfolio/update-recipient-status.js";
import { PortfolioUpdateSlotSchema } from "../portfolio/update-slot.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
import { VaultTableColumnSchema } from "../vault/table-column.js";
const IncomingUpdateDetailSchemaDefinition = z.object({
    attachment: z.array(PortfolioUpdateAttachmentSchema),
    column: z.array(VaultTableColumnSchema),
    companyName: z.string(),
    companyWebsite: z.string().nullish(),
    contact: z.array(PortfolioUpdateRecipientContactSchema),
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
    slot: z.array(PortfolioUpdateSlotSchema),
    status: PortfolioUpdateRecipientStatusSchema,
    submittedValue: z.record(z.string(), VaultTableCellValueSchema),
    tableId: z.uuid().nullish(),
    title: z.string(),
    updateId: z.uuid(),
});
/**
 * @openapiSchema IncomingUpdateDetail
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @contractShape incoming.update-detail
 * @contractRole canonical
 */
export const IncomingUpdateDetailSchema = IncomingUpdateDetailSchemaDefinition;
//# sourceMappingURL=update-detail.js.map