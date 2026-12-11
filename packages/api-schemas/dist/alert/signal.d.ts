import { z } from "zod/v4";
/**
 * Signal family emitted when a watched entity or query matches a change.
 *
 * @openapiSchema AlertSignal
 * @contractShape alert.signal
 * @contractRole canonical
 */
export declare const AlertSignalSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACQUISITION: "ACQUISITION";
    FUNDRAISE: "FUNDRAISE";
    NEWS: "NEWS";
    PROFILE_CHANGE: "PROFILE_CHANGE";
    SAVED_VIEW_MATCH: "SAVED_VIEW_MATCH";
    SOCIAL: "SOCIAL";
}>, z.ZodString]> & {
    enum: {
        ACQUISITION: "ACQUISITION";
        FUNDRAISE: "FUNDRAISE";
        NEWS: "NEWS";
        PROFILE_CHANGE: "PROFILE_CHANGE";
        SAVED_VIEW_MATCH: "SAVED_VIEW_MATCH";
        SOCIAL: "SOCIAL";
    };
};
export type AlertSignal = z.infer<typeof AlertSignalSchema>;
