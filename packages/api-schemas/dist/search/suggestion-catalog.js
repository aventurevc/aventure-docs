// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SearchSuggestionSchema } from "./suggestion.js";
const SearchSuggestionCatalogSchemaDefinition = z.object({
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
