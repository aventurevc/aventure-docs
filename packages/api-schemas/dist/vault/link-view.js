// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkCustomFieldAnswerSchema } from "./link-custom-field-answer.js";
const VaultLinkViewSchemaDefinition = z.object({
    archived: z.boolean(),
    /** Visitor public IP address recorded for this view when resolved. */
    clientIp: z.string().nullish(),
    /** Visitor two-letter ISO country code recorded for this view when resolved. */
    countryCode: z.string().nullish(),
    /** Captured custom field responses attached to this view. */
    customFieldAnswer: z.array(VaultLinkCustomFieldAnswerSchema),
    documentId: z.uuid().nullish(),
    downloadedAt: z.iso.datetime({ offset: true }).nullish(),
    fileRequestId: z.uuid().nullish(),
    fileRequestRecipientId: z.uuid().nullish(),
    guestSessionId: z.uuid().nullish(),
    id: z.uuid(),
    linkId: z.uuid(),
    /** Display name of the visited share link when the link has one. */
    linkName: z.string().nullish(),
    /** Visitor state, province, or region name recorded for this view. */
    region: z.string().nullish(),
    /** Visitor state, province, or region subdivision code recorded for this view. */
    regionCode: z.string().nullish(),
    roomId: z.uuid().nullish(),
    /** Visitor canonical IANA time zone recorded for this view when resolved. */
    timeZone: z.string().nullish(),
    vaultId: z.uuid(),
    verified: z.boolean(),
    viewedAt: z.iso.datetime({ offset: true }),
    viewerEmail: z.string().nullish(),
    viewerId: z.uuid().nullish(),
    viewerName: z.string().nullish(),
});
/**
 * Analytics record for a guest view or download on a share link.
 *
 * @openapiSchema VaultLinkView
 * @contractShape vault.link-view
 * @contractRole canonical
 */
export const VaultLinkViewSchema = VaultLinkViewSchemaDefinition;
