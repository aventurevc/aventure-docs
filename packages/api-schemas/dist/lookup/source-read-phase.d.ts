import { z } from "zod/v4";
/**
 * Observed source-reading activity; unknown future phases retain their supplied copy.
 *
 * @openapiSchema LookupSourceReadPhase
 * @contractShape lookup.source-read-phase
 * @contractRole canonical
 */
export declare const LookupSourceReadPhaseSchema: z.ZodUnion<readonly [z.ZodEnum<{
    MATCHING: "MATCHING";
    READING: "READING";
}>, z.ZodString]> & {
    enum: {
        MATCHING: "MATCHING";
        READING: "READING";
    };
};
export type LookupSourceReadPhase = z.infer<typeof LookupSourceReadPhaseSchema>;
