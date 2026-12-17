import { z } from "zod/v4";
declare const VaultLinkViewSchemaDefinition: z.ZodObject<{
    archived: z.ZodBoolean;
    asn: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    asOrganization: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    automated: z.ZodOptional<z.ZodBoolean>;
    botName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    browser: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    browserVersion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    city: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    deviceType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        BOT: "BOT";
        DESKTOP: "DESKTOP";
        MOBILE: "MOBILE";
        TABLET: "TABLET";
        UNKNOWN: "UNKNOWN";
    }>, z.ZodString]> & {
        enum: {
            BOT: "BOT";
            DESKTOP: "DESKTOP";
            MOBILE: "MOBILE";
            TABLET: "TABLET";
            UNKNOWN: "UNKNOWN";
        };
    }>>;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    documentName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    downloadedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    fileRequestId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    fileRequestRecipientId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    folderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    guestSessionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    id: z.ZodUUID;
    latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    linkId: z.ZodUUID;
    linkName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    networkType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        DATACENTER: "DATACENTER";
        STANDARD: "STANDARD";
        VPN_PROXY: "VPN_PROXY";
    }>, z.ZodString]> & {
        enum: {
            DATACENTER: "DATACENTER";
            STANDARD: "STANDARD";
            VPN_PROXY: "VPN_PROXY";
        };
    }>>;
    operatingSystem: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    operatingSystemVersion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    region: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    regionCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    roomName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    timeZone: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    trafficType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        AUTOMATION: "AUTOMATION";
        BROWSER: "BROWSER";
        DECLARED_BOT: "DECLARED_BOT";
        VERIFIED_BOT: "VERIFIED_BOT";
    }>, z.ZodString]> & {
        enum: {
            AUTOMATION: "AUTOMATION";
            BROWSER: "BROWSER";
            DECLARED_BOT: "DECLARED_BOT";
            VERIFIED_BOT: "VERIFIED_BOT";
        };
    }>>;
    vaultId: z.ZodUUID;
    verified: z.ZodBoolean;
    viewedAt: z.ZodISODateTime;
    viewerEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    viewerId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    viewerName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    viewTargetType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
