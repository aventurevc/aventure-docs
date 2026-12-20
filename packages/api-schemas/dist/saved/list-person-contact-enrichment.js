// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEnrichmentOutcomeSchema } from "../contact/enrichment-outcome.js";
import { ContactEnrichmentPhoneSchema } from "../contact/enrichment-phone.js";
const SavedListPersonContactEnrichmentSchemaDefinition = z.object({
    /** Corroborated business email address, when found. */
    email: z.string().nullish(),
    /** Short-lived proof of this caller’s matched address, absent without an eligible email match */
    emailPermit: z.string().nullish(),
    /** Provider-reported email verification status, when supplied. */
    emailStatus: z.string().nullish(),
    /** Whether a corroborated contact was found, missed, or withheld as suppressed. */
    outcome: ContactEnrichmentOutcomeSchema,
    /** Saved-list person UUID. */
    personId: z.uuid(),
    /** Corroborated phone numbers returned by the provider, if any. */
    phone: z.array(ContactEnrichmentPhoneSchema),
});
/**
 * Contact enrichment outcome for one person in a saved list.
 *
 * @openapiSchema SavedListPersonContactEnrichment
 * @contractShape saved.list-person-contact-enrichment
 * @contractRole canonical
 */
export const SavedListPersonContactEnrichmentSchema = SavedListPersonContactEnrichmentSchemaDefinition;
