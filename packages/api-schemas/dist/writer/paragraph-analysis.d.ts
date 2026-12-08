import { z } from "zod/v4";
/**
 * Meta-analysis judgments assigned to one paragraph.
 *
 * @openapiSchema WriterParagraphAnalysis
 * @contractShape writer.paragraph-analysis
 * @contractRole canonical
 */
export declare const WriterParagraphAnalysisSchema: z.ZodObject<{
    answer: z.ZodBoolean;
    section: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export interface WriterParagraphAnalysisSchemaInput extends z.input<typeof WriterParagraphAnalysisSchema> {
}
export type WriterParagraphAnalysis = z.infer<typeof WriterParagraphAnalysisSchema>;
