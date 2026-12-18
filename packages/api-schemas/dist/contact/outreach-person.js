// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactOutreachPersonSchemaDefinition = z.object({
    /** Latest time a personal email to this person was accepted by a provider. */
    acceptedAt: z.iso.datetime({ offset: true }).nullish(),
    /** When the caller manually marked this person as contacted. */
    markedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Person UUID. */
    personId: z.uuid(),
});
/**
 * Outreach timestamps for one requested person; absent timestamps indicate no recorded activity.
 *
 * @openapiSchema ContactOutreachPerson
 * @contractShape contact.outreach-person
 * @contractRole canonical
 */
export const ContactOutreachPersonSchema = ContactOutreachPersonSchemaDefinition;
