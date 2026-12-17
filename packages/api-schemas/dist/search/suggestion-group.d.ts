import { z } from "zod/v4";
/**
 * The kind of question a suggested search asks: `sourcing` finds companies to evaluate, `investors` finds who funds or backs them, `competitors` finds rivals of a named company, `providers` finds vendors of a product or service, `lookup` finds one known company, and `people` finds people.
 *
 * @openapiSchema SearchSuggestionGroup
 * @contractShape search.suggestion-group
 * @contractRole canonical
 */
export declare const SearchSuggestionGroupSchema: z.ZodEnum<{
    competitors: "competitors";
    investors: "investors";
    lookup: "lookup";
    people: "people";
    providers: "providers";
    sourcing: "sourcing";
}>;
export type SearchSuggestionGroup = z.infer<typeof SearchSuggestionGroupSchema>;
