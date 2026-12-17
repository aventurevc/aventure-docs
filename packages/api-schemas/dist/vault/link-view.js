// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkCustomFieldAnswerSchema } from "./link-custom-field-answer.js";
import { VaultLinkTargetTypeSchema } from "./link-target-type.js";
import { VaultVisitorDeviceTypeSchema } from "./visitor-device-type.js";
import { VaultVisitorNetworkTypeSchema } from "./visitor-network-type.js";
import { VaultVisitorTrafficTypeSchema } from "./visitor-traffic-type.js";
const VaultLinkViewSchemaDefinition = z.object({
    archived: z.boolean(),
    /** Autonomous System Number of the visitor IP when tracking is enabled. */
    asn: z.number().int().nullish(),
    /** Autonomous System organization name for the visitor IP when tracking is enabled. */
    asOrganization: z.string().nullish(),
    /** True when positive bot, unfurler, or browser-automation signals identified this view as automated. */
    automated: z.boolean().optional(),
    /** Identified bot, crawler, unfurler, or automation tool name when automated. */
    botName: z.string().nullish(),
    /** Visitor browser family resolved from User-Agent and Client Hints. */
    browser: z.string().nullish(),
    /** Visitor browser version resolved from User-Agent. */
    browserVersion: z.string().nullish(),
    /** Approximate visitor city when IP geolocation tracking is enabled. */
    city: z.string().nullish(),
    /** Visitor public IP address recorded for this view when tracking is enabled. */
    clientIp: z.string().nullish(),
    /** Visitor two-letter ISO country code recorded for this view when resolved. */
    countryCode: z.string().nullish(),
    /** Captured custom field responses attached to this view. */
    customFieldAnswer: z.array(VaultLinkCustomFieldAnswerSchema),
    /** Visitor device category resolved from request headers. */
    deviceType: VaultVisitorDeviceTypeSchema.nullish(),
    documentId: z.uuid().nullish(),
    /** Display name of the viewed document when still present. */
    documentName: z.string().nullish(),
    downloadedAt: z.iso.datetime({ offset: true }).nullish(),
    fileRequestId: z.uuid().nullish(),
    fileRequestRecipientId: z.uuid().nullish(),
    /** Folder UUID viewed inside a Data Room or folder share link when applicable. */
    folderId: z.uuid().nullish(),
    /** Display name of the viewed folder when still present. */
    folderName: z.string().nullish(),
    guestSessionId: z.uuid().nullish(),
    id: z.uuid(),
    /** Approximate visitor latitude in decimal degrees when tracking is enabled. */
    latitude: z.number().nullish(),
    linkId: z.uuid(),
    /** Display name of the visited share link when the link has one. */
    linkName: z.string().nullish(),
    /** Approximate visitor longitude in decimal degrees when tracking is enabled. */
    longitude: z.number().nullish(),
    /** Visitor network classification (VPN/proxy, datacenter, or standard) when tracking is enabled. */
    networkType: VaultVisitorNetworkTypeSchema.nullish(),
    /** Visitor operating system family resolved from User-Agent and Client Hints. */
    operatingSystem: z.string().nullish(),
    /** Visitor operating system version resolved from User-Agent. */
    operatingSystemVersion: z.string().nullish(),
    /** Approximate visitor postal code when IP geolocation tracking is enabled. */
    postalCode: z.string().nullish(),
    /** Visitor state, province, or region name recorded for this view. */
    region: z.string().nullish(),
    /** Visitor state, province, or region subdivision code recorded for this view. */
    regionCode: z.string().nullish(),
    roomId: z.uuid().nullish(),
    /** Display name of the viewed Data Room when still present. */
    roomName: z.string().nullish(),
    /** Visitor canonical IANA time zone recorded for this view when resolved. */
    timeZone: z.string().nullish(),
    /** Actor traffic classification resolved from request headers and automation signals. */
    trafficType: VaultVisitorTrafficTypeSchema.nullish(),
    vaultId: z.uuid(),
    verified: z.boolean(),
    viewedAt: z.iso.datetime({ offset: true }),
    viewerEmail: z.string().nullish(),
    viewerId: z.uuid().nullish(),
    viewerName: z.string().nullish(),
    /** Resolved target kind for this individual view event (document, folder, room, or request). */
    viewTargetType: VaultLinkTargetTypeSchema.nullish(),
});
/**
 * Analytics record for a guest view or download on a share link.
 *
 * @openapiSchema VaultLinkView
 * @contractShape vault.link-view
 * @contractRole canonical
 */
export const VaultLinkViewSchema = VaultLinkViewSchemaDefinition;
