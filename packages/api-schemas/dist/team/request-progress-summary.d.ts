import { z } from "zod/v4";
/**
 * Summary counts across recipients in one request.
 *
 * @openapiSchema TeamRequestProgressSummary
 * @contractShape team.request-progress-summary
 * @contractRole canonical
 */
export declare const TeamRequestProgressSummarySchema: z.ZodObject<{
    approvedCount: z.ZodInt;
    bouncedEmailCount: z.ZodInt;
    inProgressCount: z.ZodInt;
    notStartedCount: z.ZodInt;
    revisionRequestedCount: z.ZodInt;
    submittedCount: z.ZodInt;
    totalCount: z.ZodInt;
}, z.core.$strip>;
export interface TeamRequestProgressSummarySchemaInput extends z.input<typeof TeamRequestProgressSummarySchema> {
}
export type TeamRequestProgressSummary = z.infer<typeof TeamRequestProgressSummarySchema>;
/**
 * @deprecated Use TeamRequestProgressSummarySchema instead.
 * @openapiSchema TeamRequestProgressSummary
 * @contractShape team.request-progress-summary
 * @contractRole projection
 */
export { TeamRequestProgressSummarySchema as PortfolioUpdateProgressSummarySchema, type TeamRequestProgressSummary as PortfolioUpdateProgressSummary, type TeamRequestProgressSummarySchemaInput as PortfolioUpdateProgressSummarySchemaInput, };
