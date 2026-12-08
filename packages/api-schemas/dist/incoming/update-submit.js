// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateLinkAttachmentSchema } from "../portfolio/update-link-attachment.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
const IncomingUpdateSubmitSchemaDefinition = z.object({
    existingDocumentId: z.array(z.uuid()),
    expectedRevision: z.int().nullish(),
    linkAttachment: z.array(PortfolioUpdateLinkAttachmentSchema),
    note: z.string().max(2000).nullish(),
    reportingCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    value: z.record(z.string(), VaultTableCellValueSchema),
});
/**
 * @openapiSchema IncomingUpdateSubmit
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @contractShape incoming.update-submit
 * @contractRole canonical
 */
export const IncomingUpdateSubmitSchema = IncomingUpdateSubmitSchemaDefinition;
//# sourceMappingURL=update-submit.js.map