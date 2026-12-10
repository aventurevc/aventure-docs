// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkEmailPreviewTargetSchemaDefinition = z.object({
    email: z.string(),
    name: z.string().nullish(),
    skipReason: z.string().nullish(),
    willSend: z.boolean(),
});
/**
 * Deliverability projection for one recipient before sending a share-link email.
 *
 * @openapiSchema VaultLinkEmailPreviewTarget
 * @contractShape vault.link-email-preview-target
 * @contractRole canonical
 */
export const VaultLinkEmailPreviewTargetSchema = VaultLinkEmailPreviewTargetSchemaDefinition;
