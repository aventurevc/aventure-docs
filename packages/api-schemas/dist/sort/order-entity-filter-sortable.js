// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityFilterSortableSchema } from "../entity/filter-sortable.js";
const SortOrderEntityFilterSortableSchemaDefinition = z.object({
    /** true for descending (DESC), false for ascending (ASC) */
    descending: z.boolean(),
    /** Sort field for this resource (entity list uses EntityFilter.Sortable / published sort keys). */
    field: EntityFilterSortableSchema,
    /** Request sort key for this field: pass `sort=<sortKey>,<asc|desc>` to the matching directory list endpoint to reproduce this term. Absent when the field has no request key. */
    sortKey: z.string().nullish(),
});
/**
 * Single sort term: which enumerated sort field to use and whether direction is descending.
 *
 * @openapiSchema SortOrderEntityFilterSortable
 * @contractShape sort.order-entity-filter-sortable
 * @contractRole canonical
 */
export const SortOrderEntityFilterSortableSchema = SortOrderEntityFilterSortableSchemaDefinition;
