import { z } from "zod/v4";
/**
 * JavaScript rendering requirement for crawl checks.
 *
 * @openapiSchema EntityUrlCrawlRenderMode
 * @contractShape entity.url-crawl-render-mode
 * @contractRole canonical
 */
export declare const EntityUrlCrawlRenderModeSchema: z.ZodEnum<{
    jsEnhanced: "jsEnhanced";
    jsRequired: "jsRequired";
    static: "static";
}>;
export type EntityUrlCrawlRenderMode = z.infer<typeof EntityUrlCrawlRenderModeSchema>;
