// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateRecipientSchema } from "./update-recipient.js";
import { TeamRequestAttachmentSchema } from "../team/request-attachment.js";
import { TeamRequestChecklistSlotSchema } from "../team/request-checklist-slot.js";
import { TeamRequestRecipientContactSchema } from "../team/request-recipient-contact.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
import { VaultTableColumnSchema } from "../vault/table-column.js";
const PortfolioUpdateRecipientDetailSchemaDefinition = z.object({
    attachment: z.array(TeamRequestAttachmentSchema),
    column: z.array(VaultTableColumnSchema),
    contact: z.array(TeamRequestRecipientContactSchema),
    defaultCurrency: z.string().nullish(),
    draftValue: z.record(z.string(), VaultTableCellValueSchema),
    recipient: PortfolioUpdateRecipientSchema,
    reviewNote: z.string().nullish(),
    slot: z.array(TeamRequestChecklistSlotSchema),
    submittedValue: z.record(z.string(), VaultTableCellValueSchema),
});
/**
 * @openapiSchema PortfolioUpdateRecipientDetail
 * @contractShape portfolio.update-recipient-detail
 * @contractRole canonical
 */
export const PortfolioUpdateRecipientDetailSchema = PortfolioUpdateRecipientDetailSchemaDefinition;
