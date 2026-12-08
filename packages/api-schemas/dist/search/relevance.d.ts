import { z } from "zod/v4";
/**
 * Relevance rank that ordered a search page before any sortable column.
 *
 * @openapiSchema SearchRelevance
 * @contractShape search.relevance
 * @contractRole canonical
 */
export declare const SearchRelevanceSchema: z.ZodEnum<{
    keyword: "keyword";
    semantic: "semantic";
}>;
export type SearchRelevance = z.infer<typeof SearchRelevanceSchema>;
