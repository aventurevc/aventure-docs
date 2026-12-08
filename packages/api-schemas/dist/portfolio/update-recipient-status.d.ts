import { z } from "zod/v4";
/**
 * Current progress and review state of one portfolio company's update.
 *
 * @openapiSchema PortfolioUpdateRecipientStatus
 * @contractShape portfolio.update-recipient-status
 * @contractRole canonical
 */
export declare const PortfolioUpdateRecipientStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    APPROVED: "APPROVED";
    IN_PROGRESS: "IN_PROGRESS";
    NOT_STARTED: "NOT_STARTED";
    REVISION_REQUESTED: "REVISION_REQUESTED";
    SUBMITTED: "SUBMITTED";
}>, z.ZodString]> & {
    enum: {
        APPROVED: "APPROVED";
        IN_PROGRESS: "IN_PROGRESS";
        NOT_STARTED: "NOT_STARTED";
        REVISION_REQUESTED: "REVISION_REQUESTED";
        SUBMITTED: "SUBMITTED";
    };
};
export type PortfolioUpdateRecipientStatus = z.infer<typeof PortfolioUpdateRecipientStatusSchema>;
