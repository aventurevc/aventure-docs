import { z } from "zod/v4";
/**
 * Google's direct answer shown above the results
 *
 * @openapiSchema SearchAnswerBox
 * @contractShape search.answer-box
 * @contractRole canonical
 */
export declare const SearchAnswerBoxSchema: z.ZodObject<{
    answer: z.ZodString;
    snippet: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    type: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface SearchAnswerBoxSchemaInput extends z.input<typeof SearchAnswerBoxSchema> {
}
export type SearchAnswerBox = z.infer<typeof SearchAnswerBoxSchema>;
