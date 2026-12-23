// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Summary counts across recipients in one request.
 *
 * @openapiSchema TeamRequestProgressSummary
 * @contractShape team.request-progress-summary
 * @contractRole canonical
 */
export const TeamRequestProgressSummarySchema = z.object({
    approvedCount: z.int(),
    bouncedEmailCount: z.int(),
    inProgressCount: z.int(),
    notStartedCount: z.int(),
    revisionRequestedCount: z.int(),
    submittedCount: z.int(),
    totalCount: z.int(),
});
/**
 * @deprecated Use TeamRequestProgressSummarySchema instead.
 * @openapiSchema TeamRequestProgressSummary
 * @contractShape team.request-progress-summary
 * @contractRole projection
 */
export { TeamRequestProgressSummarySchema as PortfolioUpdateProgressSummarySchema, };
