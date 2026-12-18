// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEmailTemplateSchemaDefinition = z.object({
    /** Plain-text email message body (up to 20,000 characters). */
    body: z.string(),
    /** Timestamp when this revision was saved. */
    createdAt: z.iso.datetime({ offset: true }),
    /** Single-line template name (up to 120 characters). */
    name: z.string(),
    /** 1-based immutable revision number. */
    revision: z.int(),
    /** Plain-text email subject line (up to 200 characters). */
    subject: z.string(),
    /** Stable UUID identifying the template across revisions. */
    templateId: z.uuid(),
});
/**
 * One immutable revision of an encrypted personal outreach email template owned by the caller.
 *
 * @openapiSchema ContactEmailTemplate
 * @contractShape contact.email-template
 * @contractRole canonical
 */
export const ContactEmailTemplateSchema = ContactEmailTemplateSchemaDefinition;
