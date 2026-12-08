// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * JavaScript rendering requirement for crawl checks.
 *
 * @openapiSchema EntityUrlCrawlRenderMode
 * @contractShape entity.url-crawl-render-mode
 * @contractRole canonical
 */
export const EntityUrlCrawlRenderModeSchema = z.enum(["static", "jsRequired", "jsEnhanced"]);
