// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEmailTemplateMutationSchemaDefinition = z.object({
    /** Plain-text email message body (up to 20,000 characters). */
    body: z.string().nullish(),
    /** Current latest revision number required when editing or restoring. */
    expectedRevision: z.int().nullish(),
    /** Single-line template name (up to 120 characters). */
    name: z.string().nullish(),
    /** Prior revision number to restore as a new revision; omit name, subject, and body when restoring. */
    restoreRevision: z.int().nullish(),
    /** Plain-text email subject line (up to 200 characters). */
    subject: z.string().nullish(),
    /** Client-chosen UUID for a new template. Creating again with the same UUID returns the stored template, so a create whose answer was lost can be repeated. */
    templateId: z.uuid().nullish(),
});
/**
 * Create a personal outreach template, append an edited revision, or restore an earlier revision as the newest immutable revision. Updates require expectedRevision.
 *
 * @openapiSchema ContactEmailTemplateMutation
 * @contractShape contact.email-template-mutation
 * @contractRole canonical
 */
export const ContactEmailTemplateMutationSchema = ContactEmailTemplateMutationSchemaDefinition;
