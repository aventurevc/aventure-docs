// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * CDN or hosting provider fronting a web URL.
 *
 * @openapiSchema EntityUrlCrawlCdnProvider
 * @contractShape entity.url-crawl-cdn-provider
 * @contractRole canonical
 */
export const EntityUrlCrawlCdnProviderSchema = z.enum([
    "cloudflare",
    "akamai",
    "fastly",
    "awsCloudfront",
    "vercel",
    "netlify",
    "sucuri",
    "incapsula",
    "bunny",
    "keycdn",
    "cdn77",
    "gcore",
    "cdnetworks",
    "azureCdn",
    "leaseweb",
    "digitalocean",
    "stackpath",
    "googlecloudCdn",
    "none",
    "unknown",
]);
