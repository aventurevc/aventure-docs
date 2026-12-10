import { z } from "zod/v4";
declare const VaultLinkEmailSchemaDefinition: z.ZodObject<{
    bouncedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    createdAt: z.ZodISODateTime;
    customMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    deliveryStatus: z.ZodUnion<readonly [z.ZodEnum<{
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
    emailType: z.ZodUnion<readonly [z.ZodEnum<{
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
    errorMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    fileRequestId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    fileRequestRecipientId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    id: z.ZodUUID;
    linkId: z.ZodUUID;
    recipientEmail: z.ZodString;
    recipientName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sentAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    sentByUserId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    subject: z.ZodString;
    vaultId: z.ZodUUID;
}, z.core.$strip>;
type VaultLinkEmailDefinition = z.infer<typeof VaultLinkEmailSchemaDefinition>;
export interface VaultLinkEmailSchemaInput extends z.input<typeof VaultLinkEmailSchemaDefinition> {
}
/**
 * Recorded outbound email dispatch and delivery state for a Vault share link.
 *
 * @openapiSchema VaultLinkEmail
 * @contractShape vault.link-email
 * @contractRole canonical
 */
export declare const VaultLinkEmailSchema: z.ZodType<VaultLinkEmailDefinition, VaultLinkEmailSchemaInput>;
export type VaultLinkEmail = z.infer<typeof VaultLinkEmailSchema>;
export {};
