// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEnrichmentOutcomeSchema } from "./enrichment-outcome.js";
import { ContactEnrichmentPhoneSchema } from "./enrichment-phone.js";
import { ContactEnrichmentSourceTypeSchema } from "./enrichment-source-type.js";
const ContactEnrichmentLookupSchemaDefinition = z.object({
    /** Email address found by the provider or previously emailed by this account */
    email: z.string().nullish(),
    /** Short-lived proof of this caller’s matched address, absent without an eligible email match */
    emailPermit: z.string().nullish(),
    /** Provider-reported email verification status, when supplied */
    emailStatus: z.string().nullish(),
    /** Whether contact details were found, missing, or withheld as unavailable */
    outcome: ContactEnrichmentOutcomeSchema,
    /** Corroborated phone numbers returned by the provider, if any */
    phone: z.array(ContactEnrichmentPhoneSchema),
    /** Connected user server key that served the lookup, when user-owned */
    serverKey: z.string().nullish(),
    /** Source that ran the enrichment, when an enrichment call was made */
    sourceType: ContactEnrichmentSourceTypeSchema.nullish(),
});
/**
 * Contact details from a provider lookup or the caller's own history. An address from sent mail alone carries no provider verification status.
 *
 * @openapiSchema ContactEnrichmentLookup
 * @contractShape contact.enrichment-lookup
 * @contractRole canonical
 */
export const ContactEnrichmentLookupSchema = ContactEnrichmentLookupSchemaDefinition;
