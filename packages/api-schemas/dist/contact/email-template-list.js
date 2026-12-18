// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEmailTemplateListSchemaDefinition = z.object({
    /** Timestamp when this revision was saved. */
    createdAt: z.iso.datetime({ offset: true }),
    /** Template name recorded on this revision. */
    name: z.string(),
    /** 1-based immutable revision number. */
    revision: z.int(),
    /** Stable UUID identifying the template across revisions. */
    templateId: z.uuid(),
});
/**
 * Revision summary for one personal outreach email template version.
 *
 * @openapiSchema ContactEmailTemplateList
 * @contractShape contact.email-template-list
 * @contractRole canonical
 */
export const ContactEmailTemplateListSchema = ContactEmailTemplateListSchemaDefinition;
