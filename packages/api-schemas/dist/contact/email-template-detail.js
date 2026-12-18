// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEmailTemplateListSchema } from "./email-template-list.js";
import { ContactEmailTemplateSchema } from "./email-template.js";
const ContactEmailTemplateDetailSchemaDefinition = z.object({
    /** All saved revision headers for this template, newest first. */
    revision: z.array(ContactEmailTemplateListSchema),
    /** Requested or latest template revision. */
    template: ContactEmailTemplateSchema,
});
/**
 * Selected or latest revision of a personal outreach email template with its full revision history.
 *
 * @openapiSchema ContactEmailTemplateDetail
 * @contractShape contact.email-template-detail
 * @contractRole canonical
 */
export const ContactEmailTemplateDetailSchema = ContactEmailTemplateDetailSchemaDefinition;
