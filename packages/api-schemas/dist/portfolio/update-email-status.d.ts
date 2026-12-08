import { z } from "zod/v4";
/**
 * Tracked delivery outcome for a campaign email.
 *
 * @openapiSchema PortfolioUpdateEmailStatus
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
