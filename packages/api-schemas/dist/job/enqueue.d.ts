import { z } from "zod/v4";
/**
 * Accepted asynchronous app job enqueue response.
 *
 * @openapiSchema JobEnqueue
 * @contractShape job.enqueue
 * @contractRole canonical
 */
export declare const JobEnqueueSchema: z.ZodObject<{
    deduped: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    jobId: z.ZodUUID;
    maxRuntimeSeconds: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    mode: z.ZodString;
    nextPollAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    notificationMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    statusUrl: z.ZodString;
}, z.core.$strip>;
export interface JobEnqueueSchemaInput extends z.input<typeof JobEnqueueSchema> {
}
export type JobEnqueue = z.infer<typeof JobEnqueueSchema>;
