// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityComparablesEntrySchema } from "./comparables-entry.js";
const EntityComparablesSnapshotSchemaDefinition = z.object({
    /** Public comparable entries ordered by the deduplicated request entityId list; hidden or deleted entities are omitted. */
    entry: z.array(EntityComparablesEntrySchema),
});
/**
 * Batch comparables and valuation snapshot returning visible requested entities in deduplicated request order.
 *
 * @openapiSchema EntityComparablesSnapshot
 * @contractShape entity.comparables-snapshot
 * @contractRole canonical
 */
export const EntityComparablesSnapshotSchema = EntityComparablesSnapshotSchemaDefinition;
