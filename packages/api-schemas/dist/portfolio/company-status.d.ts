import { z } from "zod/v4";
/**
 * Lifecycle status of a managed portfolio company.
 *
 * @openapiSchema PortfolioCompanyStatus
 * @endpoint GET /v1/portfolio-companies/{portfolioCompanyId}
 * @endpoint GET /v1/teams/{teamId}/portfolio
 * @endpoint POST /v1/teams/{teamId}/portfolio
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}
 * @usedBySchema PortfolioCompanyCreateSchema
 * @usedBySchema PortfolioCompanyMutationSchema
 * @usedBySchema PortfolioCompanySchema
 * @contractShape portfolio.company-status
 * @contractRole canonical
 */
export declare const PortfolioCompanyStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACTIVE: "ACTIVE";
    ARCHIVED: "ARCHIVED";
    EXITED: "EXITED";
}>, z.ZodString]> & {
    enum: {
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        EXITED: "EXITED";
    };
};
export type PortfolioCompanyStatus = z.infer<typeof PortfolioCompanyStatusSchema>;
//# sourceMappingURL=company-status.d.ts.map