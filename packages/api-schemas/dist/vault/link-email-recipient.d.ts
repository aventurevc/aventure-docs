import { z } from "zod/v4";
declare const VaultLinkEmailRecipientSchemaDefinition: z.ZodObject<{
    email: z.ZodEmail;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultLinkEmailRecipientDefinition = z.infer<typeof VaultLinkEmailRecipientSchemaDefinition>;
export interface VaultLinkEmailRecipientSchemaInput extends z.input<typeof VaultLinkEmailRecipientSchemaDefinition> {
}
/**
 * Recipient email address and optional display name for a share-link send.
 *
 * @openapiSchema VaultLinkEmailRecipientInput
 * @contractShape vault.link-email-recipient
 * @contractRole canonical
 */
export declare const VaultLinkEmailRecipientSchema: z.ZodType<VaultLinkEmailRecipientDefinition, VaultLinkEmailRecipientSchemaInput>;
export type VaultLinkEmailRecipient = z.infer<typeof VaultLinkEmailRecipientSchema>;
export {};
