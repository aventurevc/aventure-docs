import { z } from "zod/v4";
/**
 * What a narrowing question narrows: place (headquarters country, state, or city), size (employee band), or type (one classification facet).
 *
 * @openapiSchema SearchNarrowingDimension
 * @contractShape search.narrowing-dimension
 * @contractRole canonical
 */
export declare const SearchNarrowingDimensionSchema: z.ZodUnion<readonly [z.ZodEnum<{
    place: "place";
    size: "size";
    type: "type";
}>, z.ZodString]> & {
    enum: {
        place: "place";
        size: "size";
        type: "type";
    };
};
export type SearchNarrowingDimension = z.infer<typeof SearchNarrowingDimensionSchema>;
