import { z } from "zod/v4";
declare const VaultLinkEmailSendMutationSchemaDefinition: z.ZodObject<{
    customMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    previewRevision: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    recipient: z.ZodArray<z.ZodType<{
        email: string;
        name?: string | null | undefined;
    }, import("./link-email-recipient.ts").VaultLinkEmailRecipientSchemaInput, z.core.$ZodTypeInternals<{
        email: string;
        name?: string | null | undefined;
    }, import("./link-email-recipient.ts").VaultLinkEmailRecipientSchemaInput>>>;
    subject: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultLinkEmailSendMutationDefinition = z.infer<typeof VaultLinkEmailSendMutationSchemaDefinition>;
export interface VaultLinkEmailSendMutationSchemaInput extends z.input<typeof VaultLinkEmailSendMutationSchemaDefinition> {
}
/**
 * Recipients, message template fields, and type for sending a share link by email.
 *
 * @openapiSchema VaultLinkEmailSendMutation
 * @contractShape vault.link-email-send-mutation
 * @contractRole canonical
 */
export declare const VaultLinkEmailSendMutationSchema: z.ZodType<VaultLinkEmailSendMutationDefinition, VaultLinkEmailSendMutationSchemaInput>;
export type VaultLinkEmailSendMutation = z.infer<typeof VaultLinkEmailSendMutationSchema>;
export {};
