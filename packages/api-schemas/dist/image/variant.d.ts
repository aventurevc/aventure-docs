import { z } from "zod/v4";
declare const ImageVariantSchemaDefinition: z.ZodObject<{
    contentType: z.ZodString;
    height: z.ZodInt;
    path: z.ZodString;
    width: z.ZodInt;
}, z.core.$strip>;
type ImageVariantDefinition = z.infer<typeof ImageVariantSchemaDefinition>;
export interface ImageVariantSchemaInput extends z.input<typeof ImageVariantSchemaDefinition> {
}
/**
 * A stored image variant with verified dimensions and content type
 *
 * @openapiSchema ImageVariant
 * @contractShape image.variant
 * @contractRole canonical
 */
export declare const ImageVariantSchema: z.ZodType<ImageVariantDefinition, ImageVariantSchemaInput>;
export type ImageVariant = z.infer<typeof ImageVariantSchema>;
export {};
