// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Watermark overlay template and visual layout configured on a share link.
 *
 * @openapiSchema VaultLinkWatermark
 * @contractShape vault.link-watermark
 * @contractRole canonical
 */
export const VaultLinkWatermarkSchema = z.object({
    /** Optional CSS color string applied to watermark text. */
    color: z.string().max(64).nullish(),
    /** Watermark font size in pixels. */
    fontSize: z.int().min(6).max(96).nullish(),
    /** Watermark opacity between 0.05 and 1.0. */
    opacity: z.number().min(0.05).max(1).nullish(),
    /** Anchor position when tiled is false. */
    position: z.string().max(32).nullish(),
    /** Watermark rotation in degrees between -90 and 90. */
    rotation: z.int().min(-90).max(90).nullish(),
    /** Watermark text or template supporting {{email}}, {{ip}}, {{link}}, and {{timestamp}}. */
    text: z.string().max(500),
    /** Whether the watermark tiles across each rendered page. */
    tiled: z.boolean(),
});
