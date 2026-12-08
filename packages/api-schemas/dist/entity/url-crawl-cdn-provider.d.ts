import { z } from "zod/v4";
/**
 * CDN or hosting provider fronting a web URL.
 *
 * @openapiSchema EntityUrlCrawlCdnProvider
 * @contractShape entity.url-crawl-cdn-provider
 * @contractRole canonical
 */
export declare const EntityUrlCrawlCdnProviderSchema: z.ZodEnum<{
    akamai: "akamai";
    awsCloudfront: "awsCloudfront";
    azureCdn: "azureCdn";
    bunny: "bunny";
    cdn77: "cdn77";
    cdnetworks: "cdnetworks";
    cloudflare: "cloudflare";
    digitalocean: "digitalocean";
    fastly: "fastly";
    gcore: "gcore";
    googlecloudCdn: "googlecloudCdn";
    incapsula: "incapsula";
    keycdn: "keycdn";
    leaseweb: "leaseweb";
    netlify: "netlify";
    none: "none";
    stackpath: "stackpath";
    sucuri: "sucuri";
    unknown: "unknown";
    vercel: "vercel";
}>;
export type EntityUrlCrawlCdnProvider = z.infer<typeof EntityUrlCrawlCdnProviderSchema>;
