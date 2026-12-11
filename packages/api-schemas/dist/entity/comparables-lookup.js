// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityComparablesLookupSchemaDefinition = z.strictObject({
    /** Entity UUIDs to include in the snapshot (1 to 25 values, deduplicated preserving order). */
    entityId: z.array(z.uuid()).min(1).max(25),
});
/**
 * Batch lookup containing 1 to 25 entity UUIDs for a comparables and valuation snapshot.
 *
 * @openapiSchema EntityComparablesLookup
 * @contractShape entity.comparables-lookup
 * @contractRole canonical
 */
export const EntityComparablesLookupSchema = EntityComparablesLookupSchemaDefinition;
