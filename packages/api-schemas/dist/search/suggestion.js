// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityListFilterSchema } from "../entity/list-filter.js";
import { PersonFilterSchema } from "../person/filter.js";
import { SearchSuggestionGroupSchema } from "./suggestion-group.js";
const SearchSuggestionSchemaDefinition = z.object({
    /** The exact POST /v1/entities/search body this query means; set for company searches. */
    entityListFilter: EntityListFilterSchema.nullish(),
    /** The kind of question this search asks, used to vary examples shown together. */
    group: SearchSuggestionGroupSchema.nullish(),
    /** The exact POST /v1/people/search body this query means; set for people searches. */
    personFilter: PersonFilterSchema.nullish(),
    /** The plain-language search shown to visitors. */
    query: z.string(),
});
/**
 * A suggested search query and the exact structured search request it means. Exactly one of entityListFilter and personFilter is set.
 *
 * @openapiSchema SearchSuggestion
 * @contractShape search.suggestion
 * @contractRole canonical
 */
export const SearchSuggestionSchema = SearchSuggestionSchemaDefinition;
