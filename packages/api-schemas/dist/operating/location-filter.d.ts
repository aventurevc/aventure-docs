import { z } from "zod/v4";
/**
 * Filter to entities with any current operating physical location (operating HQ, storefront, franchise, or unclassified physical address; excludes legal-seat domicile-only rows) matching state, city, postalCode, or geographic radius.
 *
 * @openapiSchema OperatingLocationFilter
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/directory/shared/slug/{slug}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/directory/exports
 * @endpoint POST /v1/directory/shared
 * @endpoint POST /v1/entities/filters/refine
 * @endpoint POST /v1/entities/filters/search
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/people/search
 * @endpoint POST /v1/research/runs
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/natural/entities
 * @endpoint POST /v1/search/natural/people
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityFilterSchema
 * @usedBySchema EntityListFilterSchema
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
//# sourceMappingURL=location-filter.d.ts.map