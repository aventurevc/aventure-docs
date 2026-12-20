// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEnrichmentOutcomeSchema } from "./enrichment-outcome.js";
import { ContactEnrichmentPhoneSchema } from "./enrichment-phone.js";
import { ContactEnrichmentSourceTypeSchema } from "./enrichment-source-type.js";
const ContactEnrichmentLookupSchemaDefinition = z.object({
    /** Corroborated business email address, when found */
    email: z.string().nullish(),
    /** Short-lived proof of this caller’s matched address, absent without an eligible email match */
    emailPermit: z.string().nullish(),
    /** Provider-reported email verification status, when supplied */
    emailStatus: z.string().nullish(),
    /** Whether a corroborated contact was found, missed, or withheld as unavailable */
    outcome: ContactEnrichmentOutcomeSchema,
    /** Corroborated phone numbers returned by the provider, if any */
    phone: z.array(ContactEnrichmentPhoneSchema),
    /** Connected user server key that served the lookup, when user-owned */
    serverKey: z.string().nullish(),
    /** Source that ran the enrichment, when an enrichment call was made */
    sourceType: ContactEnrichmentSourceTypeSchema.nullish(),
});
/**
 * Contact enrichment answer for one person, fresh from the provider or reused from its kept answer.
 *
 * @openapiSchema ContactEnrichmentLookup
 * @contractShape contact.enrichment-lookup
 * @contractRole canonical
 */
export const ContactEnrichmentLookupSchema = ContactEnrichmentLookupSchemaDefinition;
