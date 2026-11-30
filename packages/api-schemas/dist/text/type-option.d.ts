import { z } from "zod/v4";
declare const TextTypeOptionSchemaDefinition: z.ZodObject<{
    canonical: z.ZodString;
    maxWords: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    minWords: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    paragraphShape: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        maxChars: z.ZodInt;
        maxClaimWords: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        maxParagraphs: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        maxSentences: z.ZodInt;
        minChars: z.ZodInt;
        minParagraphs: z.ZodInt;
        minSentences: z.ZodInt;
    }, z.core.$strip>>>;
    privateType: z.ZodBoolean;
    rewriteHint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    terminalParagraphShape: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        maxChars: z.ZodInt;
        maxClaimWords: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        maxParagraphs: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        maxSentences: z.ZodInt;
        minChars: z.ZodInt;
        minParagraphs: z.ZodInt;
        minSentences: z.ZodInt;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type TextTypeOptionDefinition = z.infer<typeof TextTypeOptionSchemaDefinition>;
export interface TextTypeOptionSchemaInput extends z.input<typeof TextTypeOptionSchemaDefinition> {
}
/**
 * A text type the text endpoints accept; entity rows include minWords, maxWords, rewriteHint, paragraphShape, and terminalParagraphShape when that type has length and paragraph rules.
 *
 * @openapiSchema TextTypeOption
 * @endpoint GET /v1/entities/texts/types
 * @contractShape text.type-option
 * @contractRole canonical
 */
export declare const TextTypeOptionSchema: z.ZodType<TextTypeOptionDefinition, TextTypeOptionSchemaInput>;
export type TextTypeOption = z.infer<typeof TextTypeOptionSchema>;
export {};
//# sourceMappingURL=type-option.d.ts.map