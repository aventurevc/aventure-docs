import { z } from "zod/v4";
/**
 * Research run lifecycle state
 *
 * @openapiSchema HarnessRunStatus
 * @contractShape harness.run-status
 * @contractRole canonical
 */
export declare const HarnessRunStatusSchema: z.ZodEnum<{
    completed: "completed";
    failed: "failed";
    queued: "queued";
    running: "running";
    stopped: "stopped";
}>;
export type HarnessRunStatus = z.infer<typeof HarnessRunStatusSchema>;
