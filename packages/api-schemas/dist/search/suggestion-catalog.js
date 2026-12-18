// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SearchSuggestionSchema } from "./suggestion.js";
const SearchSuggestionCatalogSchemaDefinition = z.object({
    /** Questions the homepage answers, in rotation order; independent of the search suggestions. Each is 3 to 60 characters, and activation requires the published answer at its query slug to answer that exact question. Empty until the operator nominates questions. */
    homepageQuestion: z.array(z.string()).optional(),
    /** Ordered search queries shown to visitors; 1 to 500 distinct entries. */
    query: z.array(z.string()),
    /** The same searches in the same order, each with the exact search request it means. Empty until the operator curates the corpus; when present, query lists exactly these entries' queries. */
    suggestion: z.array(SearchSuggestionSchema).optional(),
});
/**
 * The served list of suggested search queries.
 *
 * @openapiSchema SearchSuggestionCatalog
 * @contractShape search.suggestion-catalog
 * @contractRole canonical
 */
export const SearchSuggestionCatalogSchema = SearchSuggestionCatalogSchemaDefinition;
