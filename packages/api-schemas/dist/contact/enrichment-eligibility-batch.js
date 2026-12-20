// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEnrichmentSourceSchema } from "./enrichment-source.js";
import { PersonContactEnrichmentEligibilitySchema } from "../person/contact-enrichment-eligibility.js";
import { ResearchAllowanceSchema } from "../research/allowance.js";
const ContactEnrichmentEligibilityBatchSchemaDefinition = z.object({
    /** UTC-month allowance for built-in white-label Treg enrichments, when entitled. */
    managedAllowance: ResearchAllowanceSchema.nullish(),
    /** Per-person eligibility state in requested order. */
    person: z.array(PersonContactEnrichmentEligibilitySchema),
    /** Built-in and user-connected providers available when any person is not opted out. */
    source: z.array(ContactEnrichmentSourceSchema),
});
/**
 * Batch contact-enrichment eligibility states and available sources for requested person UUIDs.
 *
 * @openapiSchema ContactEnrichmentEligibilityBatch
 * @contractShape contact.enrichment-eligibility-batch
 * @contractRole canonical
 */
export const ContactEnrichmentEligibilityBatchSchema = ContactEnrichmentEligibilityBatchSchemaDefinition;
