import { z } from "zod/v4";
/**
 * Summary counts across recipients in one campaign.
 *
 * @openapiSchema PortfolioUpdateProgressSummary
 * @contractShape portfolio.update-progress-summary
 * @contractRole canonical
 */
export declare const PortfolioUpdateProgressSummarySchema: z.ZodObject<{
    approvedCount: z.ZodInt;
    bouncedEmailCount: z.ZodInt;
    inProgressCount: z.ZodInt;
    notStartedCount: z.ZodInt;
    revisionRequestedCount: z.ZodInt;
    submittedCount: z.ZodInt;
    totalCount: z.ZodInt;
}, z.core.$strip>;
export interface PortfolioUpdateProgressSummarySchemaInput extends z.input<typeof PortfolioUpdateProgressSummarySchema> {
}
export type PortfolioUpdateProgressSummary = z.infer<typeof PortfolioUpdateProgressSummarySchema>;
