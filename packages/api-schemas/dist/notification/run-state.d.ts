import { z } from "zod/v4";
/**
 * Progress of the harness run a notification reports: QUEUED while it waits for a worker, including a started run waiting to retry; RUNNING while a worker holds it; FINISHED when it completed; FAILED when it could not finish; STOPPED when it was stopped before finishing. Until QUEUED and STOPPED are reported, a waiting run reads RUNNING and a stopped run FAILED. Readers accept members they do not yet know.
 *
 * @openapiSchema NotificationRunState
 * @contractShape notification.run-state
 * @contractRole canonical
 */
export declare const NotificationRunStateSchema: z.ZodUnion<readonly [z.ZodEnum<{
    FAILED: "FAILED";
    FINISHED: "FINISHED";
    QUEUED: "QUEUED";
    RUNNING: "RUNNING";
    STOPPED: "STOPPED";
}>, z.ZodString]> & {
    enum: {
        FAILED: "FAILED";
        FINISHED: "FINISHED";
        QUEUED: "QUEUED";
        RUNNING: "RUNNING";
        STOPPED: "STOPPED";
    };
};
export type NotificationRunState = z.infer<typeof NotificationRunStateSchema>;
