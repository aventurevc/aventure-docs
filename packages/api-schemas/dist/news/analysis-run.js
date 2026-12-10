// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { NewsAnalysisRunStatusSchema } from "./analysis-run-status.js";
/**
 * Status and times of an article's newest analysis run, without run, requester, or instruction details.
 *
 * @openapiSchema NewsAnalysisRun
 * @contractShape news.analysis-run
 * @contractRole canonical
 */
export const NewsAnalysisRunSchema = z.object({
    /** When the run ended; absent while it is queued or running. */
    endedAt: z.iso.datetime({ offset: true }).nullish(),
    /** When the run was requested. */
    queuedAt: z.iso.datetime({ offset: true }),
    /** When a QUEUED run retries after a failed attempt; absent unless a retry is scheduled. */
    retryAt: z.iso.datetime({ offset: true }).nullish(),
    /** When the run first started. A QUEUED run with startedAt already started and went back to the queue to retry, so it is not waiting for its first start. */
    startedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Where the newest analysis run stands. */
    status: NewsAnalysisRunStatusSchema,
});
