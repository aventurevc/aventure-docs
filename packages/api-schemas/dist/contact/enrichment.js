// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEnrichmentSourceSchema } from "./enrichment-source.js";
import { ContactEnrichmentStateSchema } from "./enrichment-state.js";
import { ResearchAllowanceSchema } from "../research/allowance.js";
const ContactEnrichmentSchemaDefinition = z.object({
    /** UTC-month allowance for built-in white-label Treg contact enrichments; absent when built-in Treg is not configured or the caller lacks an entitled plan */
    managedAllowance: ResearchAllowanceSchema.nullish(),
    /** Built-in and user-connected providers available to run contact enrichment; always empty when state is OPTED_OUT */
    source: z.array(ContactEnrichmentSourceSchema),
    /** Current contact-enrichment eligibility state for this person and caller */
    state: ContactEnrichmentStateSchema,
    /** True when an offered Treg source cannot verify this person without a LinkedIn person profile or current employer website; omitted otherwise. */
    tregConfirmationRequired: z.boolean().nullish(),
});
/**
 * Whether the signed-in caller can enrich contact info for this person and which built-in or user-connected providers are available. Opted-out people return only OPTED_OUT.
 *
 * @openapiSchema ContactEnrichment
 * @contractShape contact.enrichment
 * @contractRole canonical
 */
export const ContactEnrichmentSchema = ContactEnrichmentSchemaDefinition;
