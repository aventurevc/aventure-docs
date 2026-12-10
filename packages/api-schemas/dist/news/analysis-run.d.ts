import { z } from "zod/v4";
/**
 * Status and times of an article's newest analysis run, without run, requester, or instruction details.
 *
 * @openapiSchema NewsAnalysisRun
 * @contractShape news.analysis-run
 * @contractRole canonical
 */
export declare const NewsAnalysisRunSchema: z.ZodObject<{
    endedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    queuedAt: z.ZodISODateTime;
    retryAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    startedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        COMPLETED_WITHOUT_REPORT: "COMPLETED_WITHOUT_REPORT";
        FAILED: "FAILED";
        PUBLISHED: "PUBLISHED";
        QUEUED: "QUEUED";
        RUNNING: "RUNNING";
        STOPPED: "STOPPED";
    }>, z.ZodString]> & {
        enum: {
            COMPLETED_WITHOUT_REPORT: "COMPLETED_WITHOUT_REPORT";
            FAILED: "FAILED";
            PUBLISHED: "PUBLISHED";
            QUEUED: "QUEUED";
            RUNNING: "RUNNING";
            STOPPED: "STOPPED";
        };
    };
}, z.core.$strip>;
export interface NewsAnalysisRunSchemaInput extends z.input<typeof NewsAnalysisRunSchema> {
}
export type NewsAnalysisRun = z.infer<typeof NewsAnalysisRunSchema>;
