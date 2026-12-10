// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NewsAnalysisRunStatusSchemaKnownMembers = z.enum([
    "QUEUED",
    "RUNNING",
    "STOPPED",
    "FAILED",
    "COMPLETED_WITHOUT_REPORT",
    "PUBLISHED",
]);
/**
 * QUEUED while the run waits for a worker, including a started run waiting to retry; RUNNING while a worker holds it; STOPPED when it was stopped; FAILED when it could not finish; COMPLETED_WITHOUT_REPORT when it finished and the article's current analysis is not its own, because it published none or a later publication replaced it; PUBLISHED when it published the article's current analysis. Readers accept members they do not yet know.
 *
 * @openapiSchema NewsAnalysisRunStatus
 * @contractShape news.analysis-run-status
 * @contractRole canonical
 */
export const NewsAnalysisRunStatusSchema = Object.assign(z.union([NewsAnalysisRunStatusSchemaKnownMembers, z.string()]), { enum: NewsAnalysisRunStatusSchemaKnownMembers.enum });
