import { z } from "zod/v4";
declare const EntityUniqueIdFilterSchemaDefinition: z.ZodObject<{
    identifier: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    idType: z.ZodString;
}, z.core.$strip>;
type EntityUniqueIdFilterDefinition = z.infer<typeof EntityUniqueIdFilterSchemaDefinition>;
export interface EntityUniqueIdFilterSchemaInput extends z.input<typeof EntityUniqueIdFilterSchemaDefinition> {
}
/**
 * Public-registry identifier predicate: entities holding an identifier in this namespace, or this exact identifier when identifier is supplied. Private namespaces are refused.
 *
 * @openapiSchema EntityUniqueIdFilter
 * @contractShape entity.unique-id-filter
 * @contractRole canonical
 */
export declare const EntityUniqueIdFilterSchema: z.ZodType<EntityUniqueIdFilterDefinition, EntityUniqueIdFilterSchemaInput>;
export type EntityUniqueIdFilter = z.infer<typeof EntityUniqueIdFilterSchema>;
export {};
