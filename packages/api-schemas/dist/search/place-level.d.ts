import { z } from "zod/v4";
/**
 * Headquarters level a place option filters on.
 *
 * @openapiSchema SearchPlaceLevel
 * @contractShape search.place-level
 * @contractRole canonical
 */
export declare const SearchPlaceLevelSchema: z.ZodUnion<readonly [z.ZodEnum<{
    city: "city";
    country: "country";
    state: "state";
}>, z.ZodString]> & {
    enum: {
        city: "city";
        country: "country";
        state: "state";
    };
};
export type SearchPlaceLevel = z.infer<typeof SearchPlaceLevelSchema>;
