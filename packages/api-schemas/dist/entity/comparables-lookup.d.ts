import { z } from "zod/v4";
declare const EntityComparablesLookupSchemaDefinition: z.ZodObject<{
    entityId: z.ZodArray<z.ZodUUID>;
    exitAsOfDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
}, z.core.$strict>;
type EntityComparablesLookupDefinition = z.infer<typeof EntityComparablesLookupSchemaDefinition>;
export interface EntityComparablesLookupSchemaInput extends z.input<typeof EntityComparablesLookupSchemaDefinition> {
}
/**
 * Batch lookup containing 1 to 25 entity UUIDs for a comparables and valuation snapshot.
 *
 * @openapiSchema EntityComparablesLookup
 * @contractShape entity.comparables-lookup
 * @contractRole canonical
 */
export declare const EntityComparablesLookupSchema: z.ZodType<EntityComparablesLookupDefinition, EntityComparablesLookupSchemaInput>;
export type EntityComparablesLookup = z.infer<typeof EntityComparablesLookupSchema>;
export {};
