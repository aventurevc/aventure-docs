// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateLinkAttachmentSchema } from "../portfolio/update-link-attachment.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
const IncomingUpdateDraftMutationSchemaDefinition = z.object({
    expectedRevision: z.int().nullish(),
    linkAttachment: z.array(PortfolioUpdateLinkAttachmentSchema).nullish(),
    reportingCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    /** Structured form cell answers keyed by columnKey. Defaults to empty. */
    value: z.record(z.string(), VaultTableCellValueSchema).optional(),
});
/**
 * @openapiSchema IncomingUpdateDraftMutation
 * @contractShape incoming.update-draft-mutation
 * @contractRole canonical
 */
export const IncomingUpdateDraftMutationSchema = IncomingUpdateDraftMutationSchemaDefinition;
