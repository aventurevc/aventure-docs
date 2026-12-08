import { z } from "zod/v4";
declare const SearchQualifierOptionSchemaDefinition: z.ZodObject<{
    label: z.ZodString;
    query: z.ZodString;
}, z.core.$strip>;
type SearchQualifierOptionDefinition = z.infer<typeof SearchQualifierOptionSchemaDefinition>;
export interface SearchQualifierOptionSchemaInput extends z.input<typeof SearchQualifierOptionSchemaDefinition> {
}
/**
 * One rewritten query a qualifier offers.
 *
 * @openapiSchema SearchQualifierOption
 * @contractShape search.qualifier-option
 * @contractRole canonical
 */
export declare const SearchQualifierOptionSchema: z.ZodType<SearchQualifierOptionDefinition, SearchQualifierOptionSchemaInput>;
export type SearchQualifierOption = z.infer<typeof SearchQualifierOptionSchema>;
export {};
