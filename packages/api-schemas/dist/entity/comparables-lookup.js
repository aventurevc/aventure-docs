// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityComparablesLookupSchemaDefinition = z.strictObject({
    /** Entity UUIDs to include in the snapshot (1 to 25 values, deduplicated preserving order). */
    entityId: z.array(z.uuid()).min(1).max(25),
    /** Opt-in: when present, the snapshot also returns precedentExit, the completed acquisitions and IPOs of each requested entity in the five calendar years ending on this date (inclusive). Omit it to keep the response without precedentExit. */
    exitAsOfDate: z.iso.date().nullish(),
});
/**
 * Batch lookup containing 1 to 25 entity UUIDs for a comparables and valuation snapshot.
 *
 * @openapiSchema EntityComparablesLookup
 * @contractShape entity.comparables-lookup
 * @contractRole canonical
 */
export const EntityComparablesLookupSchema = EntityComparablesLookupSchemaDefinition;
