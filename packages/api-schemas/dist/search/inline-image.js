// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SearchInlineImageSchemaDefinition = z.object({
    /** Original image URL, or Google's thumbnail URL when no original is given */
    imageUrl: z.string(),
    /** Source page URL */
    pageUrl: z.string(),
    /** Name of the source */
    sourceName: z.string().nullish(),
});
/**
 * An image shown with its source page
 *
 * @openapiSchema SearchInlineImage
 * @contractShape search.inline-image
 * @contractRole canonical
 */
export const SearchInlineImageSchema = SearchInlineImageSchemaDefinition;
