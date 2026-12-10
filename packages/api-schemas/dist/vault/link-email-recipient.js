// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkEmailRecipientSchemaDefinition = z.object({
    email: z.email().max(320),
    name: z.string().max(200).nullish(),
});
/**
 * Recipient email address and optional display name for a share-link send.
 *
 * @openapiSchema VaultLinkEmailRecipientInput
 * @contractShape vault.link-email-recipient
 * @contractRole canonical
 */
export const VaultLinkEmailRecipientSchema = VaultLinkEmailRecipientSchemaDefinition;
