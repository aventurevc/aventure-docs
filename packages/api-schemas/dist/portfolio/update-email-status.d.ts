import { z } from "zod/v4";
/**
 * Tracked delivery outcome for a campaign email.
 *
 * @openapiSchema PortfolioUpdateEmailStatus
 * @endpoint GET /v1/portfolio-updates/{updateId}/emails
 * @usedBySchema PortfolioUpdateEmailDeliverySchema
 * @contractShape portfolio.update-email-status
 * @contractRole canonical
 */
export declare const PortfolioUpdateEmailStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    BOUNCED: "BOUNCED";
    FAILED: "FAILED";
    PENDING: "PENDING";
    SENT: "SENT";
    SUPPRESSED: "SUPPRESSED";
}>, z.ZodString]> & {
    enum: {
        BOUNCED: "BOUNCED";
        FAILED: "FAILED";
        PENDING: "PENDING";
        SENT: "SENT";
        SUPPRESSED: "SUPPRESSED";
    };
};
export type PortfolioUpdateEmailStatus = z.infer<typeof PortfolioUpdateEmailStatusSchema>;
//# sourceMappingURL=update-email-status.d.ts.map