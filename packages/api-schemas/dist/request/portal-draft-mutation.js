// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestLinkAttachmentSchema } from "../team/request-link-attachment.js";
import { VaultTableCellValueSchema } from "../vault/table-cell-value.js";
const RequestPortalDraftMutationSchemaDefinition = z.object({
    expectedRevision: z.int().nullish(),
    linkAttachment: z.array(TeamRequestLinkAttachmentSchema).nullish(),
    reportingCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    /** Structured form cell answers keyed by columnKey. Defaults to empty. */
    value: z.record(z.string(), VaultTableCellValueSchema).optional(),
});
/**
 * @openapiSchema RequestPortalDraftMutation
 * @contractShape request.portal-draft-mutation
 * @contractRole canonical
 */
export const RequestPortalDraftMutationSchema = RequestPortalDraftMutationSchemaDefinition;
/**
 * @deprecated Use RequestPortalDraftMutationSchema instead.
 * @openapiSchema RequestPortalDraftMutation
 * @contractShape request.portal-draft-mutation
 * @contractRole projection
 */
export { RequestPortalDraftMutationSchema as IncomingUpdateDraftMutationSchema, };
