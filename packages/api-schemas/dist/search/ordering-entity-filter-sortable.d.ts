import { z } from "zod/v4";
declare const SearchOrderingEntityFilterSortableSchemaDefinition: z.ZodObject<{
    order: z.ZodArray<z.ZodType<{
        descending: boolean;
        field: string;
        sortKey?: string | null | undefined;
    }, import("../sort/order-entity-filter-sortable.ts").SortOrderEntityFilterSortableSchemaInput, z.core.$ZodTypeInternals<{
        descending: boolean;
        field: string;
        sortKey?: string | null | undefined;
    }, import("../sort/order-entity-filter-sortable.ts").SortOrderEntityFilterSortableSchemaInput>>>;
    relevance: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        keyword: "keyword";
        semantic: "semantic";
    }>>>;
}, z.core.$strip>;
type SearchOrderingEntityFilterSortableDefinition = z.infer<typeof SearchOrderingEntityFilterSortableSchemaDefinition>;
export interface SearchOrderingEntityFilterSortableSchemaInput extends z.input<typeof SearchOrderingEntityFilterSortableSchemaDefinition> {
}
/**
 * Ordering applied to a search result page: an optional relevance rank that precedes the sortable-column terms.
 *
 * @openapiSchema SearchOrderingEntityFilterSortable
 * @contractShape search.ordering-entity-filter-sortable
 * @contractRole canonical
 */
export declare const SearchOrderingEntityFilterSortableSchema: z.ZodType<SearchOrderingEntityFilterSortableDefinition, SearchOrderingEntityFilterSortableSchemaInput>;
export type SearchOrderingEntityFilterSortable = z.infer<typeof SearchOrderingEntityFilterSortableSchema>;
export {};
