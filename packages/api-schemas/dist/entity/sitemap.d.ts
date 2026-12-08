import { z } from "zod/v4";
/**
 * Which of the entity's profile pages are listed in sitemap.xml; this does not confirm that a write succeeded. Each flag is true only when the page's data EXISTS AND every entity the page shows (this entity and any other, such as the acquired or acquiring company behind `hasAcquisitions`) is currently publicly visible (not hidden, and included in the sitemap). Flags come from a precomputed view that a scheduled refresh rebuilds; a refresh requested soon after a completed one waits for the next scheduled run, so polling sooner changes nothing. A `false` flag whose qualifying write committed after the last refresh started clears on the next refresh. A `false` flag whose write predates that refresh means an entity the page shows is still hidden: publish it, after checking that entity's own record.
 *
 * @openapiSchema EntitySitemap
 * @contractShape entity.sitemap
 * @contractRole canonical
 */
export declare const EntitySitemapSchema: z.ZodObject<{
    hasAcquisitions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    hasAnalysis: z.ZodBoolean;
    hasEmployees: z.ZodBoolean;
    hasFundraising: z.ZodBoolean;
    hasNews: z.ZodBoolean;
    productServiceSlug: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export interface EntitySitemapSchemaInput extends z.input<typeof EntitySitemapSchema> {
}
export type EntitySitemap = z.infer<typeof EntitySitemapSchema>;
