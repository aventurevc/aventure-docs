// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkAudienceTypeSchema } from "./link-audience-type.js";
import { VaultLinkCustomFieldMutationSchema } from "./link-custom-field-mutation.js";
import { VaultLinkRecipientSchema } from "./link-recipient.js";
import { VaultLinkTargetTypeSchema } from "./link-target-type.js";
import { VaultLinkWatermarkSchema } from "./link-watermark.js";
const VaultLinkMutationSchemaDefinition = z.object({
    allowDownload: z.boolean().nullish(),
    /** Allowed guest email addresses or domains. */
    allowEntry: z.array(z.string()).max(250).nullish(),
    archived: z.boolean().nullish(),
    audienceType: VaultLinkAudienceTypeSchema.nullish(),
    confidentialView: z.boolean().nullish(),
    /** Ordered custom intake questions for guests. */
    customField: z.array(VaultLinkCustomFieldMutationSchema).max(25).nullish(),
    customMetatagEnabled: z.boolean().nullish(),
    /** Denied guest email addresses or domains. */
    denyEntry: z.array(z.string()).max(250).nullish(),
    /** Document UUID targeted when creating a document share link. */
    documentId: z.uuid().nullish(),
    emailAuthenticated: z.boolean().nullish(),
    emailProtected: z.boolean().nullish(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    feedbackEnabled: z.boolean().nullish(),
    /** Request UUID linked when managed for a team request. */
    fileRequestId: z.uuid().nullish(),
    /** Recipient UUID linked for a tracked campaign recipient link. */
    fileRequestRecipientId: z.uuid().nullish(),
    /** Folder UUID required for folder links. Supply its roomId only if it belongs to a room. */
    folderId: z.uuid().nullish(),
    metaDescription: z.string().max(1000).nullish(),
    metaTitle: z.string().max(255).nullish(),
    name: z.string().max(255).nullish(),
    notificationEnabled: z.boolean().nullish(),
    /** Optional link passcode; send null in PATCH to remove an existing passcode. */
    passcode: z.string().max(128).nullish(),
    /** Publish or unpublish this link. Defaults to false on create; omit to preserve on update. */
    publiclyListed: z.boolean().nullish(),
    questionEnabled: z.boolean().nullish(),
    /** Ordered parties this link was made for. Omit to keep the stored list; send a list to replace it and an empty list to clear it. Recipients whose record is not shown are kept by a save and are not part of the list sent or returned; the limit of 100 counts them. Attribution only: never grants or denies access. */
    recipient: z.array(VaultLinkRecipientSchema).max(100).nullish(),
    /** Data room UUID targeted when creating a room share link. */
    roomId: z.uuid().nullish(),
    screenshotProtection: z.boolean().nullish(),
    showBanner: z.boolean().nullish(),
    /** Optional workspace-unique internal reference code for team organization; never alters the share URL (lnk_...) or Data Room URL. */
    slug: z.string().max(120).nullish(),
    /** Target asset kind; folder links must explicitly declare folder. */
    targetType: VaultLinkTargetTypeSchema.nullish(),
    /** Visitor group UUIDs associated with this link. */
    visitorGroupId: z.array(z.uuid()).max(50).nullish(),
    watermarkConfig: VaultLinkWatermarkSchema.nullish(),
    watermarkEnabled: z.boolean().nullish(),
    welcomeMessage: z.string().max(2000).nullish(),
});
/**
 * Create or merge-patch a Vault share link policy, custom fields, and groups.
 *
 * @openapiSchema VaultLinkMutation
 * @contractShape vault.link-mutation
 * @contractRole canonical
 */
export const VaultLinkMutationSchema = VaultLinkMutationSchemaDefinition;
