// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { IncomingUpdateInlineFileSchema } from "./update-inline-file.js";
import { PortfolioUpdateLinkAttachmentSchema } from "../portfolio/update-link-attachment.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
const IncomingUpdateSubmitSchemaDefinition = z.object({
    /** Existing Vault document UUIDs attached to this response. Defaults to empty. */
    existingDocumentId: z.array(z.uuid()).optional(),
    expectedRevision: z.int().nullish(),
    /** Small files carried inline as base64 for authenticated callers that cannot send multipart form data. At most 3 files of 2097152 bytes each; the request's own file limits and allowed types also apply. Guest invitation links refuse them. */
    inlineFile: z.array(IncomingUpdateInlineFileSchema).max(3).optional(),
    /** External URL link deliverables attached to this response. Defaults to empty. */
    linkAttachment: z.array(PortfolioUpdateLinkAttachmentSchema).optional(),
    note: z.string().max(2000).nullish(),
    reportingCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    /** Structured form cell answers keyed by columnKey. Defaults to empty. */
    value: z.record(z.string(), VaultTableCellValueSchema).optional(),
});
/**
 * @openapiSchema IncomingUpdateSubmit
 * @contractShape incoming.update-submit
 * @contractRole canonical
 */
export const IncomingUpdateSubmitSchema = IncomingUpdateSubmitSchemaDefinition;
