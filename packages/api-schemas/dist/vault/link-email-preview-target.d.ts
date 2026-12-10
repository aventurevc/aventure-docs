import { z } from "zod/v4";
declare const VaultLinkEmailPreviewTargetSchemaDefinition: z.ZodObject<{
    email: z.ZodString;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    skipReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    willSend: z.ZodBoolean;
}, z.core.$strip>;
type VaultLinkEmailPreviewTargetDefinition = z.infer<typeof VaultLinkEmailPreviewTargetSchemaDefinition>;
export interface VaultLinkEmailPreviewTargetSchemaInput extends z.input<typeof VaultLinkEmailPreviewTargetSchemaDefinition> {
}
/**
 * Deliverability projection for one recipient before sending a share-link email.
 *
 * @openapiSchema VaultLinkEmailPreviewTarget
 * @contractShape vault.link-email-preview-target
 * @contractRole canonical
 */
export declare const VaultLinkEmailPreviewTargetSchema: z.ZodType<VaultLinkEmailPreviewTargetDefinition, VaultLinkEmailPreviewTargetSchemaInput>;
export type VaultLinkEmailPreviewTarget = z.infer<typeof VaultLinkEmailPreviewTargetSchema>;
export {};
