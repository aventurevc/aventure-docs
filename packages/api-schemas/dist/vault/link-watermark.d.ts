import { z } from "zod/v4";
/**
 * Watermark overlay template and visual layout configured on a share link.
 *
 * @openapiSchema VaultLinkWatermark
 * @contractShape vault.link-watermark
 * @contractRole canonical
 */
export declare const VaultLinkWatermarkSchema: z.ZodObject<{
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    fontSize: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    opacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    position: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rotation: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    text: z.ZodString;
    tiled: z.ZodBoolean;
}, z.core.$strip>;
export interface VaultLinkWatermarkSchemaInput extends z.input<typeof VaultLinkWatermarkSchema> {
}
export type VaultLinkWatermark = z.infer<typeof VaultLinkWatermarkSchema>;
