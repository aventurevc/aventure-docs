// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEnrichmentStateSchema } from "../contact/enrichment-state.js";
const PersonContactEnrichmentEligibilitySchemaDefinition = z.object({
    /** Person UUID checked. */
    personId: z.uuid(),
    /** Current contact-enrichment eligibility state for this person and caller. */
    state: ContactEnrichmentStateSchema,
    /** True when an offered Treg source cannot verify this person without a LinkedIn person profile or current employer website; omitted otherwise. */
    tregConfirmationRequired: z.boolean().nullish(),
});
/**
 * Contact-enrichment eligibility state for one requested person UUID.
 *
 * @openapiSchema PersonContactEnrichmentEligibility
 * @contractShape person.contact-enrichment-eligibility
 * @contractRole canonical
 */
export const PersonContactEnrichmentEligibilitySchema = PersonContactEnrichmentEligibilitySchemaDefinition;
