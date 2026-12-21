// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEmailSchemaDefinition = z.object({
    body: z.string(),
    intentId: z.uuid(),
    permit: z.string(),
    recipient: z.string(),
    senderId: z.uuid(),
    subject: z.string(),
});
/**
 * @openapiSchema ContactEmail
 * @contractShape contact.email
 * @contractRole canonical
 */
export const ContactEmailSchema = ContactEmailSchemaDefinition;
