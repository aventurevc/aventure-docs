// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEnrichmentPhoneSchemaDefinition = z.object({
    /** Do-not-call status reported by the provider, when present */
    dncStatus: z.string().nullish(),
    /** Sanitized phone number returned by the provider */
    number: z.string(),
});
/**
 * One phone number returned by a contact-enrichment provider.
 *
 * @openapiSchema ContactEnrichmentPhone
 * @contractShape contact.enrichment-phone
 * @contractRole canonical
 */
export const ContactEnrichmentPhoneSchema = ContactEnrichmentPhoneSchemaDefinition;
