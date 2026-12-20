import { z } from "zod/v4";
/**
 * @openapiSchema Annotations
 * @contractShape annotations.annotation
 * @contractRole canonical
 * @ownerModule annotations/annotation.ts
 */
export declare const AnnotationsSchema: z.ZodObject<{
    audience: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        assistant: "assistant";
        user: "user";
    }>>>;
    lastModified: z.ZodOptional<z.ZodString>;
    priority: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export interface AnnotationsSchemaInput extends z.input<typeof AnnotationsSchema> {
}
export type Annotations = z.infer<typeof AnnotationsSchema>;
