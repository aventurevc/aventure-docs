import { z } from "zod/v4";
/**
 * Current lifecycle status of a data-engineering run.
 *
 * @openapiSchema DataEngineeringJobRunStatus
 * @contractShape data.engineering-job-run-status
 * @contractRole canonical
 */
export declare const DataEngineeringJobRunStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    cancelled: "cancelled";
    failed: "failed";
    requested: "requested";
    running: "running";
    stopped: "stopped";
    succeeded: "succeeded";
}>, z.ZodString]> & {
    enum: {
        cancelled: "cancelled";
        failed: "failed";
        requested: "requested";
        running: "running";
        stopped: "stopped";
        succeeded: "succeeded";
    };
};
export type DataEngineeringJobRunStatus = z.infer<typeof DataEngineeringJobRunStatusSchema>;
