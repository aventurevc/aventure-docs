// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityListFilterSchema } from "../entity/list-filter.js";
import { PersonFilterSchema } from "../person/filter.js";
import { SavedViewSortFieldSchema } from "./view-sort-field.js";
const SavedViewParamSchemaDefinition = z.object({
    column: z.array(z.string()).max(200),
    columnWidth: z.array(z.int()).max(200),
    direction: z.string().nullish(),
    filter: EntityListFilterSchema,
    orderBy: SavedViewSortFieldSchema.nullish(),
    page: z.int().nullish(),
    personFilter: PersonFilterSchema.nullish(),
    size: z.int().nullish(),
});
/**
 * Saved filter and presentation state for a view Owns the persisted query-state object used by saved views without falling back to loose JSON bags
 *
 * @openapiSchema SavedViewParam
 * @contractShape saved.view-param
 * @contractRole canonical
 */
export const SavedViewParamSchema = SavedViewParamSchemaDefinition;
