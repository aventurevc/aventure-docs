import { z } from "zod/v4";
declare const VaultLinkMutationSchemaDefinition: z.ZodObject<{
    allowDownload: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    allowEntry: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    archived: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    audienceType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        general: "general";
        group: "group";
        team: "team";
    }>, z.ZodString]> & {
        enum: {
            general: "general";
            group: "group";
            team: "team";
        };
    }>>;
    confidentialView: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    customField: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        disabled?: boolean | null | undefined;
        fieldType?: string | null | undefined;
        identifier?: string | null | undefined;
        label?: string | null | undefined;
        option?: string[] | null | undefined;
        orderIndex?: number | null | undefined;
        placeholder?: string | null | undefined;
        required?: boolean | null | undefined;
    }, import("./link-custom-field-mutation.ts").VaultLinkCustomFieldMutationSchemaInput, z.core.$ZodTypeInternals<{
        disabled?: boolean | null | undefined;
        fieldType?: string | null | undefined;
        identifier?: string | null | undefined;
        label?: string | null | undefined;
        option?: string[] | null | undefined;
        orderIndex?: number | null | undefined;
        placeholder?: string | null | undefined;
        required?: boolean | null | undefined;
    }, import("./link-custom-field-mutation.ts").VaultLinkCustomFieldMutationSchemaInput>>>>>;
    customMetatagEnabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    denyEntry: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    emailAuthenticated: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    emailProtected: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    expiresAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    feedbackEnabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    fileRequestId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    fileRequestRecipientId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    metaDescription: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    metaTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    notificationEnabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    passcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    publiclyListed: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    questionEnabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    recipient: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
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
    }, import("./link-recipient.ts").VaultLinkRecipientSchemaInput>>>>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    screenshotProtection: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    showBanner: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    targetType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>;
    visitorGroupId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
    watermarkConfig: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fontSize: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        opacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rotation: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        text: z.ZodString;
        tiled: z.ZodBoolean;
    }, z.core.$strip>>>;
    watermarkEnabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    welcomeMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultLinkMutationDefinition = z.infer<typeof VaultLinkMutationSchemaDefinition>;
export interface VaultLinkMutationSchemaInput extends z.input<typeof VaultLinkMutationSchemaDefinition> {
}
/**
 * Create or merge-patch a Vault share link policy, custom fields, and groups.
 *
 * @openapiSchema VaultLinkMutation
 * @contractShape vault.link-mutation
 * @contractRole canonical
 */
export declare const VaultLinkMutationSchema: z.ZodType<VaultLinkMutationDefinition, VaultLinkMutationSchemaInput>;
export type VaultLinkMutation = z.infer<typeof VaultLinkMutationSchema>;
export {};
