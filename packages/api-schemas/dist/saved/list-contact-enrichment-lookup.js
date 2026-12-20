// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SavedListPersonContactEnrichmentSchema } from "./list-person-contact-enrichment.js";
const SavedListContactEnrichmentLookupSchemaDefinition = z.object({
    /** Per-person contact-enrichment outcomes in saved-list order. */
    person: z.array(SavedListPersonContactEnrichmentSchema),
    /** Saved list ID. */
    savedListId: z.int(),
    /** User-connected Apollo server key that ran the bulk enrichment. */
    serverKey: z.string(),
});
/**
 * Bulk contact-enrichment outcomes for one saved list via user-connected Apollo.
 *
 * @openapiSchema SavedListContactEnrichmentLookup
 * @contractShape saved.list-contact-enrichment-lookup
 * @contractRole canonical
 */
export const SavedListContactEnrichmentLookupSchema = SavedListContactEnrichmentLookupSchemaDefinition;
