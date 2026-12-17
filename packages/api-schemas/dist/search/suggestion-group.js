// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * The kind of question a suggested search asks: `sourcing` finds companies to evaluate, `investors` finds who funds or backs them, `competitors` finds rivals of a named company, `providers` finds vendors of a product or service, `lookup` finds one known company, and `people` finds people.
 *
 * @openapiSchema SearchSuggestionGroup
 * @contractShape search.suggestion-group
 * @contractRole canonical
 */
export const SearchSuggestionGroupSchema = z.enum([
    "sourcing",
    "investors",
    "competitors",
    "providers",
    "lookup",
    "people",
]);
