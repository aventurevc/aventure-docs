import { z } from "zod/v4";
declare const VaultLinkEmailPreviewSchemaDefinition: z.ZodObject<{
    bodyPreview: z.ZodString;
    deliverableCount: z.ZodInt;
    linkId: z.ZodUUID;
    previewRevision: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    shareUrl: z.ZodString;
    skippedCount: z.ZodInt;
    subject: z.ZodString;
    target: z.ZodArray<z.ZodType<{
        email: string;
        name?: string | null | undefined;
        skipReason?: string | null | undefined;
        willSend: boolean;
    }, import("./link-email-preview-target.ts").VaultLinkEmailPreviewTargetSchemaInput, z.core.$ZodTypeInternals<{
        email: string;
        name?: string | null | undefined;
        skipReason?: string | null | undefined;
        willSend: boolean;
    }, import("./link-email-preview-target.ts").VaultLinkEmailPreviewTargetSchemaInput>>>;
}, z.core.$strip>;
type VaultLinkEmailPreviewDefinition = z.infer<typeof VaultLinkEmailPreviewSchemaDefinition>;
export interface VaultLinkEmailPreviewSchemaInput extends z.input<typeof VaultLinkEmailPreviewSchemaDefinition> {
}
/**
 * Rendered email subject, plain-text body, share URL, and recipient delivery checks.
 *
 * @openapiSchema VaultLinkEmailPreview
 * @contractShape vault.link-email-preview
 * @contractRole canonical
 */
export declare const VaultLinkEmailPreviewSchema: z.ZodType<VaultLinkEmailPreviewDefinition, VaultLinkEmailPreviewSchemaInput>;
export type VaultLinkEmailPreview = z.infer<typeof VaultLinkEmailPreviewSchema>;
export {};
