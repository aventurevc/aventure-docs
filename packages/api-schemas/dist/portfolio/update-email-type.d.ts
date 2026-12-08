import { z } from "zod/v4";
/**
 * Category of email sent for a portfolio update campaign.
 *
 * @openapiSchema PortfolioUpdateEmailType
 * @endpoint GET /v1/portfolio-updates/{updateId}/emails
 * @usedBySchema PortfolioUpdateEmailDeliverySchema
 * @contractShape portfolio.update-email-type
 * @contractRole canonical
 */
export declare const PortfolioUpdateEmailTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    CONFIRMATION: "CONFIRMATION";
    INITIAL: "INITIAL";
    INVITE: "INVITE";
    OVERDUE: "OVERDUE";
    REMINDER: "REMINDER";
    REVISION_REQUESTED: "REVISION_REQUESTED";
}>, z.ZodString]> & {
    enum: {
        CONFIRMATION: "CONFIRMATION";
        INITIAL: "INITIAL";
        INVITE: "INVITE";
        OVERDUE: "OVERDUE";
        REMINDER: "REMINDER";
        REVISION_REQUESTED: "REVISION_REQUESTED";
    };
};
export type PortfolioUpdateEmailType = z.infer<typeof PortfolioUpdateEmailTypeSchema>;
//# sourceMappingURL=update-email-type.d.ts.map