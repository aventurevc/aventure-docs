import { z } from "zod/v4";
/**
 * Current delivery outcome for an outbound share-link email.
 *
 * @openapiSchema VaultLinkEmailStatus
 * @contractShape vault.link-email-status
 * @contractRole canonical
 */
export declare const VaultLinkEmailStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    BOUNCED: "BOUNCED";
    FAILED: "FAILED";
    QUEUED: "QUEUED";
    SENT: "SENT";
    SUPPRESSED: "SUPPRESSED";
}>, z.ZodString]> & {
    enum: {
        BOUNCED: "BOUNCED";
        FAILED: "FAILED";
        QUEUED: "QUEUED";
        SENT: "SENT";
        SUPPRESSED: "SUPPRESSED";
    };
};
export type VaultLinkEmailStatus = z.infer<typeof VaultLinkEmailStatusSchema>;
