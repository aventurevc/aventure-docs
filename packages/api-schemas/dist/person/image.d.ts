import { z } from "zod/v4";
declare const PersonImageSchemaDefinition: z.ZodObject<{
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
type PersonImageDefinition = z.infer<typeof PersonImageSchemaDefinition>;
export interface PersonImageSchemaInput extends z.input<typeof PersonImageSchemaDefinition> {
}
/**
 * A person's image fields, as returned in detail and list responses.
 *
 * @openapiSchema PersonImage
 * @contractShape person.image
 * @contractRole canonical
 */
export declare const PersonImageSchema: z.ZodType<PersonImageDefinition, PersonImageSchemaInput>;
export type PersonImage = z.infer<typeof PersonImageSchema>;
export {};
