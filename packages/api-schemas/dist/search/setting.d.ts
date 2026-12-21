import { z } from "zod/v4";
declare const SearchSettingSchemaDefinition: z.ZodObject<{
    autoEnrichNewOnSearch: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    refreshLinkedin: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type SearchSettingDefinition = z.infer<typeof SearchSettingSchemaDefinition>;
export interface SearchSettingSchemaInput extends z.input<typeof SearchSettingSchemaDefinition> {
}
/**
 * Search settings for the authenticated user
 *
 * @openapiSchema SearchSetting
 * @contractShape search.setting
 * @contractRole canonical
 */
export declare const SearchSettingSchema: z.ZodType<SearchSettingDefinition, SearchSettingSchemaInput>;
export type SearchSetting = z.infer<typeof SearchSettingSchema>;
export {};
