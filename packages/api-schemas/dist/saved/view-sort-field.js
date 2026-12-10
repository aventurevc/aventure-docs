// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Saved sort selection for a view
 *
 * @openapiSchema SavedViewSortField
 * @contractShape saved.view-sort-field
 * @contractRole canonical
 */
export const SavedViewSortFieldSchema = z.object({
    id: z.string().nullish(),
    label: z.string().nullish(),
    value: z.string(),
});
