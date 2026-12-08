// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContentSourceTypeSchema } from "./source-type.js";
/**
 * Why content matched a meaning-based (semantic) search.
 *
 * @openapiSchema ContentEmbeddingMatch
 * @contractShape content.embedding-match
 * @contractRole canonical
 */
export const ContentEmbeddingMatchSchema = z.object({
    /** Timestamp when the embedding row was computed. */
    computedAt: z.iso.datetime({ offset: true }),
    /** pgvector cosine distance where lower is closer. */
    cosineDistance: z.number(),
    /** Cosine similarity score where higher is closer. */
    cosineScore: z.number(),
    /** Embedding model/profile version for this row. */
    modelVersion: z.string(),
    /** Rank by meaning similarity among the nearest-neighbor candidates returned, starting at 1. */
    rank: z.int(),
    /** SHA-256 hash of the source content. */
    sourceHash: z.string(),
    /** Content embedding source identifier. */
    sourceId: z.string(),
    /** Kind of content that matched. */
    sourceType: ContentSourceTypeSchema,
});
