import { z } from "zod/v4";
/**
 * A person's image fields, as returned in detail and list responses.
 *
 * @openapiSchema PersonImage
 * @contractShape person.image
 * @contractRole canonical
 */
export declare const PersonImageSchema: z.ZodObject<{
    isMonogram: z.ZodBoolean;
    picture: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    pictureVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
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
export interface PersonImageSchemaInput extends z.input<typeof PersonImageSchema> {
}
export type PersonImage = z.infer<typeof PersonImageSchema>;
