import { z } from "zod/v4";
/**
 * Expansion scope for an alert rule: DIRECT matches the watched target itself, COMPETITOR expands across normalized competitor relationships, and SEMANTIC_SIMILAR expands across precomputed semantically similar entities.
 *
 * @openapiSchema AlertMatchScope
 * @contractShape alert.match-scope
 * @contractRole canonical
 */
export declare const AlertMatchScopeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    COMPETITOR: "COMPETITOR";
    DIRECT: "DIRECT";
    SEMANTIC_SIMILAR: "SEMANTIC_SIMILAR";
}>, z.ZodString]> & {
    enum: {
        COMPETITOR: "COMPETITOR";
        DIRECT: "DIRECT";
        SEMANTIC_SIMILAR: "SEMANTIC_SIMILAR";
    };
};
export type AlertMatchScope = z.infer<typeof AlertMatchScopeSchema>;
