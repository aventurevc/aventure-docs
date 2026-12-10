import { z } from "zod/v4";
/**
 * Grouped entity image fields for square, standard, and monogram logo state
 *
 * @openapiSchema EntityImage
 * @contractShape entity.image
 * @contractRole canonical
 */
export declare const EntityImageSchema: z.ZodObject<{
    hasOwnLogo: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isMonogram: z.ZodBoolean;
    logo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    logoSquare: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    logoSquareHash: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    logoSquareVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        contentType: string;
        height: number;
        path: string;
        width: number;
    }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
        contentType: string;
        height: number;
        path: string;
        width: number;
    }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
    logoVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        contentType: string;
        height: number;
        path: string;
        width: number;
    }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
        contentType: string;
        height: number;
        path: string;
        width: number;
    }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
}, z.core.$strip>;
export interface EntityImageSchemaInput extends z.input<typeof EntityImageSchema> {
}
export type EntityImage = z.infer<typeof EntityImageSchema>;
