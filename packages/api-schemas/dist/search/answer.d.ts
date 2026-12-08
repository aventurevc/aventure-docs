import { z } from "zod/v4";
/**
 * Answer to a natural-language question, grounded only in the response's entity records and passages. A written answer always has a paragraph; when the evidence does not answer the question, LOW confidence paragraphs state what the cited evidence does show. No paragraph means the answer abstained: the answer check refused every drafted paragraph, a requested recorded-figure composition held no figure, or `provenance.answerUnavailable` is true. LOW confidence with paragraphs means the evidence answers only part of the question or at least one kept paragraph passed the answer check only below its acceptance bar.
 *
 * @openapiSchema SearchAnswer
 * @contractShape search.answer
 * @contractRole canonical
 */
export declare const SearchAnswerSchema: z.ZodObject<{
    citation: z.ZodArray<z.ZodType<{
        entityId: string;
        source: string;
        sourceId: string;
    }, import("./answer-citation.ts").SearchAnswerCitationSchemaInput, z.core.$ZodTypeInternals<{
        entityId: string;
        source: string;
        sourceId: string;
    }, import("./answer-citation.ts").SearchAnswerCitationSchemaInput>>>;
    confidence: z.ZodEnum<{
        HIGH: "HIGH";
        LOW: "LOW";
        MEDIUM: "MEDIUM";
    }>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    heading: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    paragraph: z.ZodArray<z.ZodType<{
        citation: {
            entityId: string;
            source: string;
            sourceId: string;
        }[];
        text: string;
        topic?: string | null | undefined;
        webSource?: {
            title: string;
            url: string;
        }[] | undefined;
    }, import("./answer-paragraph.ts").SearchAnswerParagraphSchemaInput, z.core.$ZodTypeInternals<{
        citation: {
            entityId: string;
            source: string;
            sourceId: string;
        }[];
        text: string;
        topic?: string | null | undefined;
        webSource?: {
            title: string;
            url: string;
        }[] | undefined;
    }, import("./answer-paragraph.ts").SearchAnswerParagraphSchemaInput>>>;
    relatedQuery: z.ZodArray<z.ZodString>;
    shareable: z.ZodBoolean;
    text: z.ZodString;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface SearchAnswerSchemaInput extends z.input<typeof SearchAnswerSchema> {
}
export type SearchAnswer = z.infer<typeof SearchAnswerSchema>;
