import { z } from "zod/v4";
declare const SearchAnswerParagraphSchemaDefinition: z.ZodObject<{
    citation: z.ZodArray<z.ZodType<{
        entityId: string;
        source: string;
        sourceId: string;
    }, import("./answer-citation.ts").SearchAnswerCitationSchemaInput, z.core.$ZodTypeInternals<{
        entityId: string;
        source: string;
        sourceId: string;
    }, import("./answer-citation.ts").SearchAnswerCitationSchemaInput>>>;
    text: z.ZodString;
    topic: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    webSource: z.ZodOptional<z.ZodArray<z.ZodType<{
        title: string;
        url: string;
    }, import("./answer-web-source.ts").SearchAnswerWebSourceSchemaInput, z.core.$ZodTypeInternals<{
        title: string;
        url: string;
    }, import("./answer-web-source.ts").SearchAnswerWebSourceSchemaInput>>>>;
}, z.core.$strip>;
type SearchAnswerParagraphDefinition = z.infer<typeof SearchAnswerParagraphSchemaDefinition>;
export interface SearchAnswerParagraphSchemaInput extends z.input<typeof SearchAnswerParagraphSchemaDefinition> {
}
/**
 * One paragraph of an answer and the evidence it rests on.
 *
 * @openapiSchema SearchAnswerParagraph
 * @contractShape search.answer-paragraph
 * @contractRole canonical
 */
export declare const SearchAnswerParagraphSchema: z.ZodType<SearchAnswerParagraphDefinition, SearchAnswerParagraphSchemaInput>;
export type SearchAnswerParagraph = z.infer<typeof SearchAnswerParagraphSchema>;
export {};
