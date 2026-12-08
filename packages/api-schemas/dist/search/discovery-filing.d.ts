import { z } from "zod/v4";
declare const SearchDiscoveryFilingSchemaDefinition: z.ZodObject<{
    enrichmentRunId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    entityId: z.ZodUUID;
}, z.core.$strip>;
type SearchDiscoveryFilingDefinition = z.infer<typeof SearchDiscoveryFilingSchemaDefinition>;
export interface SearchDiscoveryFilingSchemaInput extends z.input<typeof SearchDiscoveryFilingSchemaDefinition> {
}
/**
 * Company record filed from one search discovery result and its queued research.
 *
 * @openapiSchema SearchDiscoveryFiling
 * @contractShape search.discovery-filing
 * @contractRole canonical
 */
export declare const SearchDiscoveryFilingSchema: z.ZodType<SearchDiscoveryFilingDefinition, SearchDiscoveryFilingSchemaInput>;
export type SearchDiscoveryFiling = z.infer<typeof SearchDiscoveryFilingSchema>;
export {};
