import { z } from "zod/v4";
declare const EntityAnalysisParagraphSchemaDefinition: z.ZodObject<{
    label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    text: z.ZodString;
}, z.core.$strip>;
type EntityAnalysisParagraphDefinition = z.infer<typeof EntityAnalysisParagraphSchemaDefinition>;
export interface EntityAnalysisParagraphSchemaInput extends z.input<typeof EntityAnalysisParagraphSchemaDefinition> {
}
/**
 * A single paragraph of analysis.
 *
 * @openapiSchema EntityAnalysisParagraph
 * @contractShape entity.analysis-paragraph
 * @contractRole canonical
 */
export declare const EntityAnalysisParagraphSchema: z.ZodType<EntityAnalysisParagraphDefinition, EntityAnalysisParagraphSchemaInput>;
export type EntityAnalysisParagraph = z.infer<typeof EntityAnalysisParagraphSchema>;
export {};
