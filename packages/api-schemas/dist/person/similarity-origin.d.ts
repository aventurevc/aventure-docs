import { z } from "zod/v4";
/**
 * Provenance origin for a similar-person result row.
 *
 * @openapiSchema PersonSimilarityOrigin
 * @contractShape person.similarity-origin
 * @contractRole canonical
 */
export declare const PersonSimilarityOriginSchema: z.ZodEnum<{
    live: "live";
    precomputed: "precomputed";
}>;
export type PersonSimilarityOrigin = z.infer<typeof PersonSimilarityOriginSchema>;
