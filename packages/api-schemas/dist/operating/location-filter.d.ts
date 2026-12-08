import { z } from "zod/v4";
/**
 * Filter to entities with any current operating physical location (operating HQ, storefront, franchise, or unclassified physical address; excludes legal-seat domicile-only rows) matching state, city, postalCode, or geographic radius.
 *
 * @openapiSchema OperatingLocationFilter
 * @contractShape operating.location-filter
 * @contractRole canonical
 */
export declare const OperatingLocationFilterSchema: z.ZodObject<{
    city: z.ZodOptional<z.ZodArray<z.ZodString>>;
    latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    postalCode: z.ZodOptional<z.ZodArray<z.ZodString>>;
    radiusKm: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    state: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export interface OperatingLocationFilterSchemaInput extends z.input<typeof OperatingLocationFilterSchema> {
}
export type OperatingLocationFilter = z.infer<typeof OperatingLocationFilterSchema>;
