import { z } from "zod/v4";
/**
 * Current progress and review state of one portfolio company's update.
 *
 * @openapiSchema PortfolioUpdateRecipientStatus
 * @endpoint GET /v1/incoming-updates
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/portfolio-updates/{updateId}/recipients
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint POST /v1/portfolio-updates/{updateId}/recipients
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @usedBySchema IncomingUpdateDetailSchema
 * @usedBySchema IncomingUpdateSchema
 * @usedBySchema PortfolioUpdateRecipientSchema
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
//# sourceMappingURL=update-recipient-status.d.ts.map