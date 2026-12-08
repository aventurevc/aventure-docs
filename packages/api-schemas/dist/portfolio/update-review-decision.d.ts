import { z } from "zod/v4";
/**
 * Decision when reviewing a portfolio company's submitted update.
 *
 * @openapiSchema PortfolioUpdateReviewDecision
 * @contractShape portfolio.update-review-decision
 * @contractRole canonical
 */
export declare const PortfolioUpdateReviewDecisionSchema: z.ZodUnion<readonly [z.ZodEnum<{
    APPROVED: "APPROVED";
    REVISION_REQUESTED: "REVISION_REQUESTED";
}>, z.ZodString]> & {
    enum: {
        APPROVED: "APPROVED";
        REVISION_REQUESTED: "REVISION_REQUESTED";
    };
};
export type PortfolioUpdateReviewDecision = z.infer<typeof PortfolioUpdateReviewDecisionSchema>;
