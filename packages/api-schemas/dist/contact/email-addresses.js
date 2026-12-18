// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Sender and recipient email addresses recorded at provider acceptance.
 *
 * @openapiSchema ContactEmailAddresses
 * @contractShape contact.email-addresses
 * @contractRole canonical
 */
export const ContactEmailAddressesSchema = z.object({
    /** Matched recipient mailbox accepted by the provider. */
    recipient: z.string(),
    /** Connected sender mailbox that submitted the email. */
    sender: z.string(),
});
