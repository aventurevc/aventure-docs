import { z } from "zod/v4";
/**
 * QUEUED while the run waits for a worker, including a started run waiting to retry; RUNNING while a worker holds it; STOPPED when it was stopped; FAILED when it could not finish; COMPLETED_WITHOUT_REPORT when it finished and the article's current analysis is not its own, because it published none or a later publication replaced it; PUBLISHED when it published the article's current analysis. Readers accept members they do not yet know.
 *
 * @openapiSchema NewsAnalysisRunStatus
 * @contractShape news.analysis-run-status
 * @contractRole canonical
 */
export declare const NewsAnalysisRunStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type NewsAnalysisRunStatus = z.infer<typeof NewsAnalysisRunStatusSchema>;
