import { z } from "zod/v4";
declare const SearchAnswerWebSourceSchemaDefinition: z.ZodObject<{
    title: z.ZodString;
    url: z.ZodString;
}, z.core.$strip>;
type SearchAnswerWebSourceDefinition = z.infer<typeof SearchAnswerWebSourceSchemaDefinition>;
export interface SearchAnswerWebSourceSchemaInput extends z.input<typeof SearchAnswerWebSourceSchemaDefinition> {
}
/**
 * A web search result an answer paragraph cites, by its page.
 *
 * @openapiSchema SearchAnswerWebSource
 * @contractShape search.answer-web-source
 * @contractRole canonical
 */
export declare const SearchAnswerWebSourceSchema: z.ZodType<SearchAnswerWebSourceDefinition, SearchAnswerWebSourceSchemaInput>;
export type SearchAnswerWebSource = z.infer<typeof SearchAnswerWebSourceSchema>;
export {};
