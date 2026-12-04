// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SearchSuggestionCatalogSchemaDefinition = z.object({
    /** Ordered search queries shown to visitors; 1 to 500 distinct entries. */
    query: z.array(z.string()),
});
/**
 * The served list of suggested search queries.
 *
 * @openapiSchema SearchSuggestionCatalog
 * @endpoint GET /v1/search/suggestions
 * @contractShape search.suggestion-catalog
 * @contractRole canonical
 */
export const SearchSuggestionCatalogSchema = SearchSuggestionCatalogSchemaDefinition;
//# sourceMappingURL=suggestion-catalog.js.map