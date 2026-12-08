import { z } from "zod/v4";
/**
 * Shared lifecycle states for async jobs (duplicate-check, logo-audit, etc.)
 *
 * @openapiSchema JobState
 * @contractShape job.state
 * @contractRole canonical
 */
export declare const JobStateSchema: z.ZodUnion<readonly [z.ZodEnum<{
    CANCELED: "CANCELED";
    COMPLETED: "COMPLETED";
    FAILED: "FAILED";
    PENDING: "PENDING";
    RUNNING: "RUNNING";
    UNKNOWN: "UNKNOWN";
}>, z.ZodString]> & {
    enum: {
        CANCELED: "CANCELED";
        COMPLETED: "COMPLETED";
        FAILED: "FAILED";
        PENDING: "PENDING";
        RUNNING: "RUNNING";
        UNKNOWN: "UNKNOWN";
    };
};
export type JobState = z.infer<typeof JobStateSchema>;
