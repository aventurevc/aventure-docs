import { z } from "zod/v4";
/**
 * Network classification for a visitor IP address (VPN/proxy, datacenter, or standard).
 *
 * @openapiSchema VaultVisitorNetworkType
 * @contractShape vault.visitor-network-type
 * @contractRole canonical
 */
export declare const VaultVisitorNetworkTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    DATACENTER: "DATACENTER";
    STANDARD: "STANDARD";
    VPN_PROXY: "VPN_PROXY";
}>, z.ZodString]> & {
    enum: {
        DATACENTER: "DATACENTER";
        STANDARD: "STANDARD";
        VPN_PROXY: "VPN_PROXY";
    };
};
export type VaultVisitorNetworkType = z.infer<typeof VaultVisitorNetworkTypeSchema>;
