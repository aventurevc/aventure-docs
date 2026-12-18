import { z } from "zod/v4";
declare const VaultLinkSchemaDefinition: z.ZodObject<{
    allowDownload: z.ZodBoolean;
    allowEntry: z.ZodArray<z.ZodString>;
    archived: z.ZodBoolean;
    audienceType: z.ZodUnion<readonly [z.ZodEnum<{
        general: "general";
        group: "group";
        team: "team";
    }>, z.ZodString]> & {
        enum: {
            general: "general";
            group: "group";
            team: "team";
        };
    };
    confidentialView: z.ZodBoolean;
    createdAt: z.ZodISODateTime;
    creatorUserId: z.ZodUUID;
    customField: z.ZodArray<z.ZodType<{
        disabled: boolean;
        fieldType: string;
        id: string;
        identifier: string;
        label: string;
        option: string[];
        orderIndex: number;
        placeholder?: string | null | undefined;
        required: boolean;
    }, import("./link-custom-field.ts").VaultLinkCustomFieldSchemaInput, z.core.$ZodTypeInternals<{
        disabled: boolean;
        fieldType: string;
        id: string;
        identifier: string;
        label: string;
        option: string[];
        orderIndex: number;
        placeholder?: string | null | undefined;
        required: boolean;
    }, import("./link-custom-field.ts").VaultLinkCustomFieldSchemaInput>>>;
    customMetatagEnabled: z.ZodBoolean;
    denyEntry: z.ZodArray<z.ZodString>;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    emailAuthenticated: z.ZodBoolean;
    emailProtected: z.ZodBoolean;
    expiresAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    feedbackEnabled: z.ZodBoolean;
    fileRequestId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    fileRequestRecipientId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    hasPasscode: z.ZodBoolean;
    id: z.ZodUUID;
    metaDescription: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    metaTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    notificationEnabled: z.ZodBoolean;
    publicId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    questionEnabled: z.ZodBoolean;
    recipient: z.ZodOptional<z.ZodArray<z.ZodType<{
        domain?: string | null | undefined;
        email?: string | null | undefined;
        entityId?: string | null | undefined;
        name?: string | null | undefined;
        recipientType: string;
        visitorGroupId?: string | null | undefined;
    }, import("./link-recipient.ts").VaultLinkRecipientSchemaInput, z.core.$ZodTypeInternals<{
        domain?: string | null | undefined;
        email?: string | null | undefined;
        entityId?: string | null | undefined;
        name?: string | null | undefined;
        recipientType: string;
        visitorGroupId?: string | null | undefined;
    }, import("./link-recipient.ts").VaultLinkRecipientSchemaInput>>>>;
    recipientName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requestTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    revokedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    screenshotProtection: z.ZodBoolean;
    sentEmailCount: z.ZodOptional<z.ZodInt>;
    shareToken: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    showBanner: z.ZodBoolean;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    targetType: z.ZodUnion<readonly [z.ZodEnum<{
        document: "document";
        folder: "folder";
        request: "request";
        request_recipient: "request_recipient";
        room: "room";
    }>, z.ZodString]> & {
        enum: {
            document: "document";
            folder: "folder";
            request: "request";
            request_recipient: "request_recipient";
            room: "room";
        };
    };
    updatedAt: z.ZodISODateTime;
    vaultId: z.ZodUUID;
    visitorGroupId: z.ZodArray<z.ZodUUID>;
    watermarkConfig: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fontSize: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        opacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rotation: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        text: z.ZodString;
        tiled: z.ZodBoolean;
    }, z.core.$strip>>>;
    watermarkEnabled: z.ZodBoolean;
    welcomeMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultLinkDefinition = z.infer<typeof VaultLinkSchemaDefinition>;
export interface VaultLinkSchemaInput extends z.input<typeof VaultLinkSchemaDefinition> {
}
/**
 * Direct share link for a Vault document or data room and its access policy.
 *
 * @openapiSchema VaultLink
 * @contractShape vault.link
 * @contractRole canonical
 */
export declare const VaultLinkSchema: z.ZodType<VaultLinkDefinition, VaultLinkSchemaInput>;
export type VaultLink = z.infer<typeof VaultLinkSchema>;
export {};
