// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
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
export const OperatingLocationFilterSchema = z.object({
    /** Operating location city or locality names. */
    city: z.array(z.string()).optional(),
    /** WGS84 center latitude for radius search (-90 to 90). Requires longitude and radiusKm. */
    latitude: z.number().min(-90).max(90).nullish(),
    /** WGS84 center longitude for radius search (-180 to 180). Requires latitude and radiusKm. */
    longitude: z.number().min(-180).max(180).nullish(),
    /** Operating location postal or ZIP codes (exact match or ZIP+4 prefix). */
    postalCode: z.array(z.string()).optional(),
    /** Search radius in kilometers (0.1 to 500). Requires latitude and longitude. */
    radiusKm: z.number().min(0.1).max(500).nullish(),
    /** Operating location state or region names or abbreviations. */
    state: z.array(z.string()).optional(),
});
//# sourceMappingURL=location-filter.js.map