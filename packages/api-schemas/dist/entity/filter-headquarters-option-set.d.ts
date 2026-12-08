import { z } from "zod/v4";
/**
 * Headquarters option hierarchy
 *
 * @openapiSchema EntityFilterHeadquartersOptionSet
 * @contractShape entity.filter-headquarters-option-set
 * @contractRole canonical
 */
export declare const EntityFilterHeadquartersOptionSetSchema: z.ZodObject<{
    country: z.ZodArray<z.ZodType<{
        country: string;
        state: {
            city: string[];
            state: string;
        }[];
    }, import("./filter-headquarters-country.ts").EntityFilterHeadquartersCountrySchemaInput, z.core.$ZodTypeInternals<{
        country: string;
        state: {
            city: string[];
            state: string;
        }[];
    }, import("./filter-headquarters-country.ts").EntityFilterHeadquartersCountrySchemaInput>>>;
}, z.core.$strip>;
export interface EntityFilterHeadquartersOptionSetSchemaInput extends z.input<typeof EntityFilterHeadquartersOptionSetSchema> {
}
export type EntityFilterHeadquartersOptionSet = z.infer<typeof EntityFilterHeadquartersOptionSetSchema>;
