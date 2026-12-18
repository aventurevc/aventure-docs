// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactOutreachEntitySchemaDefinition = z.object({
    /** Latest time a personal email to a currently associated contact was accepted by a provider. */
    acceptedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Entity UUID. */
    entityId: z.uuid(),
    /** Latest time the caller manually marked a currently associated contact as contacted. */
    markedAt: z.iso.datetime({ offset: true }).nullish(),
});
/**
 * Latest manual mark and accepted-email timestamps across an entity's currently associated public contacts.
 *
 * @openapiSchema ContactOutreachEntity
 * @contractShape contact.outreach-entity
 * @contractRole canonical
 */
export const ContactOutreachEntitySchema = ContactOutreachEntitySchemaDefinition;
