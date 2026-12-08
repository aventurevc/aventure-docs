import { z } from "zod/v4";
/**
 * Overall research answer assignment for entity text.
 *
 * @openapiSchema EntityWriterParagraphAnalysis
 * @contractShape entity.writer-paragraph-analysis
 * @contractRole canonical
 */
export declare const EntityWriterParagraphAnalysisSchema: z.ZodObject<{
    answer: z.ZodBoolean;
}, z.core.$strip>;
export interface EntityWriterParagraphAnalysisSchemaInput extends z.input<typeof EntityWriterParagraphAnalysisSchema> {
}
export type EntityWriterParagraphAnalysis = z.infer<typeof EntityWriterParagraphAnalysisSchema>;
