import { z } from "zod/v4";
/**
 * Provenance origin for a similar-entity result row.
 *
 * @openapiSchema EntitySimilarityOrigin
 * @contractShape entity.similarity-origin
 * @contractRole canonical
 */
export declare const EntitySimilarityOriginSchema: z.ZodUnion<readonly [z.ZodEnum<{
    computed: "computed";
    curated: "curated";
    derived: "derived";
    precomputed: "precomputed";
    semantic: "semantic";
}>, z.ZodString]> & {
    enum: {
        computed: "computed";
        curated: "curated";
        derived: "derived";
        precomputed: "precomputed";
        semantic: "semantic";
    };
};
export type EntitySimilarityOrigin = z.infer<typeof EntitySimilarityOriginSchema>;
