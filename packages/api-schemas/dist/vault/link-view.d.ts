import { z } from "zod/v4";
declare const VaultLinkViewSchemaDefinition: z.ZodObject<{
    archived: z.ZodBoolean;
    clientIp: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    countryCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customFieldAnswer: z.ZodArray<z.ZodType<{
        identifier: string;
        label?: string | null | undefined;
        value: string;
    }, import("./link-custom-field-answer.ts").VaultLinkCustomFieldAnswerSchemaInput, z.core.$ZodTypeInternals<{
        identifier: string;
        label?: string | null | undefined;
        value: string;
    }, import("./link-custom-field-answer.ts").VaultLinkCustomFieldAnswerSchemaInput>>>;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    downloadedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    fileRequestId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    fileRequestRecipientId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    guestSessionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    id: z.ZodUUID;
    linkId: z.ZodUUID;
    linkName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    region: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    regionCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    timeZone: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    vaultId: z.ZodUUID;
    verified: z.ZodBoolean;
    viewedAt: z.ZodISODateTime;
    viewerEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    viewerId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    viewerName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultLinkViewDefinition = z.infer<typeof VaultLinkViewSchemaDefinition>;
export interface VaultLinkViewSchemaInput extends z.input<typeof VaultLinkViewSchemaDefinition> {
}
/**
 * Analytics record for a guest view or download on a share link.
 *
 * @openapiSchema VaultLinkView
 * @contractShape vault.link-view
 * @contractRole canonical
 */
export declare const VaultLinkViewSchema: z.ZodType<VaultLinkViewDefinition, VaultLinkViewSchemaInput>;
export type VaultLinkView = z.infer<typeof VaultLinkViewSchema>;
export {};
