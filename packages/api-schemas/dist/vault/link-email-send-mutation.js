// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkEmailRecipientSchema } from "./link-email-recipient.js";
import { VaultLinkEmailTypeSchema } from "./link-email-type.js";
const VaultLinkEmailSendMutationSchemaDefinition = z.object({
    customMessage: z.string().max(2000).nullish(),
    emailType: VaultLinkEmailTypeSchema,
    /** Return the preview revision on send to reject a changed invitation URL or share policy. */
    previewRevision: z.string().nullish(),
    /** Target recipients to address with this share link email. */
    recipient: z.array(VaultLinkEmailRecipientSchema).min(1).max(50),
    subject: z.string().max(255).nullish(),
});
/**
 * Recipients, message template fields, and type for sending a share link by email.
 *
 * @openapiSchema VaultLinkEmailSendMutation
 * @contractShape vault.link-email-send-mutation
 * @contractRole canonical
 */
export const VaultLinkEmailSendMutationSchema = VaultLinkEmailSendMutationSchemaDefinition;
