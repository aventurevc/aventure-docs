// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEmailSchemaDefinition = z.object({
    /** Plain-text message. */
    body: z.string(),
    /** UUID you create for this message and keep for every attempt at it. */
    intentId: z.uuid(),
    /** The emailPermit that POST /v1/people/{personId}/contact-enrichments returned with this address. A stored contact detail has none. */
    permit: z.string(),
    /** The matched address, exactly as the contact enrichment returned it. */
    recipient: z.string(),
    /** Id of your connected mailbox, from GET /v1/app/email-senders with the same credential. */
    senderId: z.uuid(),
    /** Plain-text subject line. */
    subject: z.string(),
});
/**
 * @openapiSchema ContactEmail
 * @contractShape contact.email
 * @contractRole canonical
 */
export const ContactEmailSchema = ContactEmailSchemaDefinition;
