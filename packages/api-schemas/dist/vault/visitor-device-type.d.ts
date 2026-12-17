import { z } from "zod/v4";
/**
 * Visitor device category resolved from request headers.
 *
 * @openapiSchema VaultVisitorDeviceType
 * @contractShape vault.visitor-device-type
 * @contractRole canonical
 */
export declare const VaultVisitorDeviceTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
};
export type VaultVisitorDeviceType = z.infer<typeof VaultVisitorDeviceTypeSchema>;
