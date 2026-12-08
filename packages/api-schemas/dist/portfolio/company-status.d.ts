import { z } from "zod/v4";
/**
 * Lifecycle status of a managed portfolio company.
 *
 * @openapiSchema PortfolioCompanyStatus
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
