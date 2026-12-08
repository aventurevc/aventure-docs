// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateAttachmentSchema } from "./update-attachment.js";
import { PortfolioUpdateRecipientContactSchema } from "./update-recipient-contact.js";
import { PortfolioUpdateRecipientSchema } from "./update-recipient.js";
import { PortfolioUpdateSlotSchema } from "./update-slot.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
import { VaultTableColumnSchema } from "../vault/table-column.js";
const PortfolioUpdateRecipientDetailSchemaDefinition = z.object({
    attachment: z.array(PortfolioUpdateAttachmentSchema),
    column: z.array(VaultTableColumnSchema),
    contact: z.array(PortfolioUpdateRecipientContactSchema),
    defaultCurrency: z.string().nullish(),
    draftValue: z.record(z.string(), VaultTableCellValueSchema),
    recipient: PortfolioUpdateRecipientSchema,
    reviewNote: z.string().nullish(),
    slot: z.array(PortfolioUpdateSlotSchema),
    submittedValue: z.record(z.string(), VaultTableCellValueSchema),
});
/**
 * @openapiSchema PortfolioUpdateRecipientDetail
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @contractShape portfolio.update-recipient-detail
 * @contractRole canonical
 */
export const PortfolioUpdateRecipientDetailSchema = PortfolioUpdateRecipientDetailSchemaDefinition;
//# sourceMappingURL=update-recipient-detail.js.map