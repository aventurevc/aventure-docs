import { z } from "zod/v4";
/**
 * Paragraph rules that text must meet when written. Paragraphs split on `\n\n` (one blank line). Each paragraph must satisfy minChars..maxChars and minSentences..maxSentences; whole body must satisfy minParagraphs..maxParagraphs (null maxParagraphs = unbounded). Sentence boundaries follow Unicode rules (java.text.BreakIterator), so 'Inc.' and 'U.S.' do not split a sentence. Each paragraph ends in terminal punctuation (. ! ? or the CJK full stop, exclamation, and question marks), optionally followed by a closing quote, parenthesis, bracket, or guillemet.
 *
 * @openapiSchema ResearchParagraphShape
 * @contractShape research.paragraph-shape
 * @contractRole canonical
 */
export declare const ResearchParagraphShapeSchema: z.ZodObject<{
    maxChars: z.ZodInt;
    maxClaimWords: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    maxParagraphs: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    maxSentences: z.ZodInt;
    minChars: z.ZodInt;
    minParagraphs: z.ZodInt;
    minSentences: z.ZodInt;
}, z.core.$strip>;
export interface ResearchParagraphShapeSchemaInput extends z.input<typeof ResearchParagraphShapeSchema> {
}
export type ResearchParagraphShape = z.infer<typeof ResearchParagraphShapeSchema>;
