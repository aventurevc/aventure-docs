import { z } from "zod/v4";
declare const VaultLinkEmailSendOutcomeSchemaDefinition: z.ZodObject<{
    email: z.ZodArray<z.ZodType<{
        bouncedAt?: string | null | undefined;
        createdAt: string;
        customMessage?: string | null | undefined;
        deliveryStatus: string;
        emailType: string;
        errorMessage?: string | null | undefined;
        fileRequestId?: string | null | undefined;
        fileRequestRecipientId?: string | null | undefined;
        id: string;
        linkId: string;
        recipientEmail: string;
        recipientName?: string | null | undefined;
        sentAt?: string | null | undefined;
        sentByUserId?: string | null | undefined;
        subject: string;
        vaultId: string;
    }, import("./link-email.ts").VaultLinkEmailSchemaInput, z.core.$ZodTypeInternals<{
        bouncedAt?: string | null | undefined;
        createdAt: string;
        customMessage?: string | null | undefined;
        deliveryStatus: string;
        emailType: string;
        errorMessage?: string | null | undefined;
        fileRequestId?: string | null | undefined;
        fileRequestRecipientId?: string | null | undefined;
        id: string;
        linkId: string;
        recipientEmail: string;
        recipientName?: string | null | undefined;
        sentAt?: string | null | undefined;
        sentByUserId?: string | null | undefined;
        subject: string;
        vaultId: string;
    }, import("./link-email.ts").VaultLinkEmailSchemaInput>>>;
    enqueuedCount: z.ZodInt;
    linkId: z.ZodUUID;
    skippedCount: z.ZodInt;
}, z.core.$strip>;
type VaultLinkEmailSendOutcomeDefinition = z.infer<typeof VaultLinkEmailSendOutcomeSchemaDefinition>;
export interface VaultLinkEmailSendOutcomeSchemaInput extends z.input<typeof VaultLinkEmailSendOutcomeSchemaDefinition> {
}
/**
 * Queued delivery ledger entries and skip totals after scheduling share-link emails.
 *
 * @openapiSchema VaultLinkEmailSendOutcome
 * @contractShape vault.link-email-send-outcome
 * @contractRole canonical
 */
export declare const VaultLinkEmailSendOutcomeSchema: z.ZodType<VaultLinkEmailSendOutcomeDefinition, VaultLinkEmailSendOutcomeSchemaInput>;
export type VaultLinkEmailSendOutcome = z.infer<typeof VaultLinkEmailSendOutcomeSchema>;
export {};
