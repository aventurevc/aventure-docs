import { z } from "zod/v4";
/**
 * A prompt offered beside a broad query's results, with rewritten queries that narrow or widen it.
 *
 * @openapiSchema SearchQualifier
 * @contractShape search.qualifier
 * @contractRole canonical
 */
export declare const SearchQualifierSchema: z.ZodObject<{
    key: z.ZodString;
    option: z.ZodArray<z.ZodType<{
        label: string;
        query: string;
    }, import("./qualifier-option.ts").SearchQualifierOptionSchemaInput, z.core.$ZodTypeInternals<{
        label: string;
        query: string;
    }, import("./qualifier-option.ts").SearchQualifierOptionSchemaInput>>>;
    prompt: z.ZodString;
}, z.core.$strip>;
export interface SearchQualifierSchemaInput extends z.input<typeof SearchQualifierSchema> {
}
export type SearchQualifier = z.infer<typeof SearchQualifierSchema>;
