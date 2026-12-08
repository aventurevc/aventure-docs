import { z } from "zod/v4";
/**
 * One analysis tool invocation
 *
 * @openapiSchema EntityAnalysisInvocation
 * @contractShape entity.analysis-invocation
 * @contractRole canonical
 */
export declare const EntityAnalysisInvocationSchema: z.ZodObject<{
    instruction: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sectionKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    tool: z.ZodEnum<{
        LIST_SECTION: "LIST_SECTION";
        RENDER_SECTION: "RENDER_SECTION";
    }>;
}, z.core.$strip>;
export interface EntityAnalysisInvocationSchemaInput extends z.input<typeof EntityAnalysisInvocationSchema> {
}
export type EntityAnalysisInvocation = z.infer<typeof EntityAnalysisInvocationSchema>;
