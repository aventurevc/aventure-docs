import { z } from "zod/v4";
/**
 * SENT when the provider accepted the email; FAILED when the invitation was saved but the email could not be confirmed as sent.
 *
 * @openapiSchema TeamInvitationDelivery
 * @contractShape team.invitation-delivery
 * @contractRole canonical
 */
export declare const TeamInvitationDeliverySchema: z.ZodUnion<readonly [z.ZodEnum<{
    FAILED: "FAILED";
    SENT: "SENT";
}>, z.ZodString]> & {
    enum: {
        FAILED: "FAILED";
        SENT: "SENT";
    };
};
export type TeamInvitationDelivery = z.infer<typeof TeamInvitationDeliverySchema>;
