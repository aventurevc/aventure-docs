import { z } from "zod/v4";
declare const SearchInlineImageSchemaDefinition: z.ZodObject<{
    imageUrl: z.ZodString;
    pageUrl: z.ZodString;
    sourceName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type SearchInlineImageDefinition = z.infer<typeof SearchInlineImageSchemaDefinition>;
export interface SearchInlineImageSchemaInput extends z.input<typeof SearchInlineImageSchemaDefinition> {
}
/**
 * An image shown with its source page
 *
 * @openapiSchema SearchInlineImage
 * @contractShape search.inline-image
 * @contractRole canonical
 */
export declare const SearchInlineImageSchema: z.ZodType<SearchInlineImageDefinition, SearchInlineImageSchemaInput>;
export type SearchInlineImage = z.infer<typeof SearchInlineImageSchema>;
export {};
