import { z } from "zod/v4";
/**
 * Published page behind a research value, read from the provenance event that wrote the value. Absent for internal sources and for privacy, terms, or other legal pages.
 *
 * @openapiSchema EntityResearchPublicSource
 * @contractShape entity.research-public-source
 * @contractRole canonical
 */
export declare const EntityResearchPublicSourceSchema: z.ZodObject<{
    lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    recordedAt: z.ZodISODateTime;
    sourceDetail: z.ZodString;
}, z.core.$strip>;
export interface EntityResearchPublicSourceSchemaInput extends z.input<typeof EntityResearchPublicSourceSchema> {
}
export type EntityResearchPublicSource = z.infer<typeof EntityResearchPublicSourceSchema>;
