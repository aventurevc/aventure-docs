// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SortOrderPersonSortFieldSchemaDefinition = z.object({
    /** true for descending (DESC), false for ascending (ASC) */
    descending: z.boolean(),
    /** Sort field for this resource (entity list uses EntityFilter.Sortable / published sort keys). */
    field: z.enum([
        "ID",
        "FIRST_NAME",
        "LAST_NAME",
        "FULL_NAME",
        "SLUG",
        "CREATED_AT",
        "UPDATED_AT",
        "STATUS",
        "GENDER",
        "AMOUNT_INVESTED",
        "TOTAL_INVESTMENTS",
    ]),
    /** Request sort key for this field: pass `sort=<sortKey>,<asc|desc>` to the matching directory list endpoint to reproduce this term. Absent when the field has no request key. */
    sortKey: z.string().nullish(),
});
/**
 * Single sort term: which enumerated sort field to use and whether direction is descending.
 *
 * @openapiSchema SortOrderPersonSortField
 * @contractShape sort.order-person-sort-field
 * @contractRole canonical
 */
export const SortOrderPersonSortFieldSchema = SortOrderPersonSortFieldSchemaDefinition;
