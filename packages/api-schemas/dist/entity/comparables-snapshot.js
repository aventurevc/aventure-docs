// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityComparablesEntrySchema } from "./comparables-entry.js";
import { EntityPrecedentExitListSchema } from "./precedent-exit-list.js";
const EntityComparablesSnapshotSchemaDefinition = z.object({
    /** Public comparable entries ordered by the deduplicated request entityId list; hidden or deleted entities are omitted. */
    entry: z.array(EntityComparablesEntrySchema),
    /** Cited acquisitions and IPOs of the returned entities; present only when the request named exitAsOfDate, and empty when none qualify. */
    precedentExit: EntityPrecedentExitListSchema.nullish(),
});
/**
 * Batch comparables and valuation snapshot returning visible requested entities in deduplicated request order.
 *
 * @openapiSchema EntityComparablesSnapshot
 * @contractShape entity.comparables-snapshot
 * @contractRole canonical
 */
export const EntityComparablesSnapshotSchema = EntityComparablesSnapshotSchemaDefinition;
