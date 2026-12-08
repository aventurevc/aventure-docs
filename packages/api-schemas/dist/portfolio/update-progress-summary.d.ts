import { z } from "zod/v4";
declare const PortfolioUpdateProgressSummarySchemaDefinition: z.ZodObject<{
    approvedCount: z.ZodInt;
    bouncedEmailCount: z.ZodInt;
    inProgressCount: z.ZodInt;
    notStartedCount: z.ZodInt;
    revisionRequestedCount: z.ZodInt;
    submittedCount: z.ZodInt;
    totalCount: z.ZodInt;
}, z.core.$strip>;
type PortfolioUpdateProgressSummaryDefinition = z.infer<typeof PortfolioUpdateProgressSummarySchemaDefinition>;
export interface PortfolioUpdateProgressSummarySchemaInput extends z.input<typeof PortfolioUpdateProgressSummarySchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateProgressSummary
 * @endpoint GET /v1/portfolio-updates/{updateId}
 * @endpoint GET /v1/teams/{teamId}/portfolio-updates
 * @endpoint POST /v1/teams/{teamId}/portfolio-updates
 * @endpoint PATCH /v1/portfolio-updates/{updateId}
 * @usedBySchema PortfolioUpdateSchema
 * @contractShape portfolio.update-progress-summary
 * @contractRole canonical
 */
export declare const PortfolioUpdateProgressSummarySchema: z.ZodType<PortfolioUpdateProgressSummaryDefinition, PortfolioUpdateProgressSummarySchemaInput>;
export type PortfolioUpdateProgressSummary = z.infer<typeof PortfolioUpdateProgressSummarySchema>;
export {};
//# sourceMappingURL=update-progress-summary.d.ts.map