import { z } from "zod/v4";
declare const EntityFilterHeadquartersStateCitySchemaDefinition: z.ZodObject<{
    city: z.ZodArray<z.ZodString>;
    state: z.ZodString;
}, z.core.$strip>;
type EntityFilterHeadquartersStateCityDefinition = z.infer<typeof EntityFilterHeadquartersStateCitySchemaDefinition>;
export interface EntityFilterHeadquartersStateCitySchemaInput extends z.input<typeof EntityFilterHeadquartersStateCitySchemaDefinition> {
}
/**
 * City within a state
 *
 * @openapiSchema EntityFilterHeadquartersStateCity
 * @contractShape entity.filter-headquarters-state-city
 * @contractRole canonical
 */
export declare const EntityFilterHeadquartersStateCitySchema: z.ZodType<EntityFilterHeadquartersStateCityDefinition, EntityFilterHeadquartersStateCitySchemaInput>;
export type EntityFilterHeadquartersStateCity = z.infer<typeof EntityFilterHeadquartersStateCitySchema>;
export {};
