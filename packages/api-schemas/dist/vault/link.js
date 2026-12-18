// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkAudienceTypeSchema } from "./link-audience-type.js";
import { VaultLinkCustomFieldSchema } from "./link-custom-field.js";
import { VaultLinkRecipientSchema } from "./link-recipient.js";
import { VaultLinkTargetTypeSchema } from "./link-target-type.js";
import { VaultLinkWatermarkSchema } from "./link-watermark.js";
const VaultLinkSchemaDefinition = z.object({
    allowDownload: z.boolean(),
    /** Normalized email or domain allow-list entries for this link. */
    allowEntry: z.array(z.string()),
    archived: z.boolean(),
    audienceType: VaultLinkAudienceTypeSchema,
    confidentialView: z.boolean(),
    createdAt: z.iso.datetime({ offset: true }),
    creatorUserId: z.uuid(),
    /** Ordered custom intake fields defined on this link. */
    customField: z.array(VaultLinkCustomFieldSchema),
    customMetatagEnabled: z.boolean(),
    /** Normalized email or domain deny-list entries for this link. */
    denyEntry: z.array(z.string()),
    documentId: z.uuid().nullish(),
    emailAuthenticated: z.boolean(),
    emailProtected: z.boolean(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    feedbackEnabled: z.boolean(),
    fileRequestId: z.uuid().nullish(),
    fileRequestRecipientId: z.uuid().nullish(),
    /** Folder UUID for a folder share link, in the library or its room. */
    folderId: z.uuid().nullish(),
    /** Whether opening the link requires a shared passcode. */
    hasPasscode: z.boolean(),
    id: z.uuid(),
    metaDescription: z.string().nullish(),
    metaTitle: z.string().nullish(),
    name: z.string().nullish(),
    notificationEnabled: z.boolean(),
    /** Public listing UUID, present only while the link is published. */
    publicId: z.uuid().nullish(),
    questionEnabled: z.boolean(),
    /** Ordered parties this link was made for, as the share dialog lists them. Attribution only: access stays with the audience type, allow and deny entries, and visitor groups. */
    recipient: z.array(VaultLinkRecipientSchema).optional(),
    recipientName: z.string().nullish(),
    requestTitle: z.string().nullish(),
    revokedAt: z.iso.datetime({ offset: true }).nullish(),
    roomId: z.uuid().nullish(),
    screenshotProtection: z.boolean(),
    /** Number of share-link emails queued or sent. */
    sentEmailCount: z.int().optional(),
    /** Retrievable bearer share token returned on link creation, reads, updates, and rotation; the field is omitted until a legacy hashed link is rotated. */
    shareToken: z.string().nullish(),
    showBanner: z.boolean(),
    /** Optional workspace-unique internal reference code for team organization; never alters the share URL (lnk_...) or Data Room URL. */
    slug: z.string().nullish(),
    targetType: VaultLinkTargetTypeSchema,
    updatedAt: z.iso.datetime({ offset: true }),
    vaultId: z.uuid(),
    /** Visitor group UUIDs bound to this link. */
    visitorGroupId: z.array(z.uuid()),
    watermarkConfig: VaultLinkWatermarkSchema.nullish(),
    watermarkEnabled: z.boolean(),
    welcomeMessage: z.string().nullish(),
});
/**
 * Direct share link for a Vault document or data room and its access policy.
 *
 * @openapiSchema VaultLink
 * @contractShape vault.link
 * @contractRole canonical
 */
export const VaultLinkSchema = VaultLinkSchemaDefinition;
