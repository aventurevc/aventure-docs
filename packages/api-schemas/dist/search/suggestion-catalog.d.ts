import { z } from "zod/v4";
declare const SearchSuggestionCatalogSchemaDefinition: z.ZodObject<{
    query: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type SearchSuggestionCatalogDefinition = z.infer<typeof SearchSuggestionCatalogSchemaDefinition>;
export interface SearchSuggestionCatalogSchemaInput extends z.input<typeof SearchSuggestionCatalogSchemaDefinition> {
}
/**
 * The served list of suggested search queries.
 *
 * @openapiSchema SearchSuggestionCatalog
 * @contractShape search.suggestion-catalog
 * @contractRole canonical
 */
export declare const SearchSuggestionCatalogSchema: z.ZodType<SearchSuggestionCatalogDefinition, SearchSuggestionCatalogSchemaInput>;
export type SearchSuggestionCatalog = z.infer<typeof SearchSuggestionCatalogSchema>;
export {};
