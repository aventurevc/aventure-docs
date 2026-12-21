import { z } from "zod/v4";
/**
 * Current progress and review state of one portfolio company's update.
 *
 * @openapiSchema TeamRequestRecipientStatus
 * @contractShape team.request-recipient-status
 * @contractRole canonical
 */
export declare const TeamRequestRecipientStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type TeamRequestRecipientStatus = z.infer<typeof TeamRequestRecipientStatusSchema>;
/**
 * @deprecated Use TeamRequestRecipientStatusSchema instead.
 * @openapiSchema TeamRequestRecipientStatus
 * @contractShape team.request-recipient-status
 * @contractRole projection
 */
export { TeamRequestRecipientStatusSchema as PortfolioUpdateRecipientStatusSchema, type TeamRequestRecipientStatus as PortfolioUpdateRecipientStatus, };
