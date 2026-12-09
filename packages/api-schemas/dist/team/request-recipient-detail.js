// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateAttachmentSchema } from "../portfolio/update-attachment.js";
import { PortfolioUpdateRecipientContactSchema } from "../portfolio/update-recipient-contact.js";
import { TeamRequestRecipientSchema } from "./request-recipient.js";
import { TeamRequestSlotSchema } from "./request-slot.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
import { VaultTableColumnSchema } from "../vault/table-column.js";
const TeamRequestRecipientDetailSchemaDefinition = z.object({
    attachment: z.array(PortfolioUpdateAttachmentSchema),
    column: z.array(VaultTableColumnSchema),
    contact: z.array(PortfolioUpdateRecipientContactSchema),
    defaultCurrency: z.string().nullish(),
    draftValue: z.record(z.string(), VaultTableCellValueSchema),
    recipient: TeamRequestRecipientSchema,
    reviewNote: z.string().nullish(),
    slot: z.array(TeamRequestSlotSchema),
    submittedValue: z.record(z.string(), VaultTableCellValueSchema),
});
/**
 * @openapiSchema TeamRequestRecipientDetail
 * @contractShape team.request-recipient-detail
 * @contractRole canonical
 */
export const TeamRequestRecipientDetailSchema = TeamRequestRecipientDetailSchemaDefinition;
