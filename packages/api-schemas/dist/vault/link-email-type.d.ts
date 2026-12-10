import { z } from "zod/v4";
/**
 * Category of outbound email dispatched for a share link.
 *
 * @openapiSchema VaultLinkEmailType
 * @contractShape vault.link-email-type
 * @contractRole canonical
 */
export declare const VaultLinkEmailTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    INVITE: "INVITE";
    REMINDER: "REMINDER";
    SHARE: "SHARE";
}>, z.ZodString]> & {
    enum: {
        INVITE: "INVITE";
        REMINDER: "REMINDER";
        SHARE: "SHARE";
    };
};
export type VaultLinkEmailType = z.infer<typeof VaultLinkEmailTypeSchema>;
