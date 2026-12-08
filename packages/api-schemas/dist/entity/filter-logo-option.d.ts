import { z } from "zod/v4";
/**
 * Logo sort priority for entity search
 *
 * @openapiSchema EntityFilterLogoOption
 * @contractShape entity.filter-logo-option
 * @contractRole canonical
 */
export declare const EntityFilterLogoOptionSchema: z.ZodObject<{
    sortPriority: z.ZodOptional<z.ZodEnum<{
        ANY_LOGO_FIRST: "ANY_LOGO_FIRST";
        NONE: "NONE";
        REAL_LOGO_FIRST: "REAL_LOGO_FIRST";
    }>>;
}, z.core.$strip>;
export interface EntityFilterLogoOptionSchemaInput extends z.input<typeof EntityFilterLogoOptionSchema> {
}
export type EntityFilterLogoOption = z.infer<typeof EntityFilterLogoOptionSchema>;
