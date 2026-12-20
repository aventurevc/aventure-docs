import { z } from "zod/v4";
/**
 * @openapiSchema ToolAnnotations
 * @contractShape tool.annotations
 * @contractRole canonical
 * @ownerModule tool/annotations.ts
 */
export declare const ToolAnnotationsSchema: z.ZodObject<{
    destructiveHint: z.ZodOptional<z.ZodBoolean>;
    idempotentHint: z.ZodOptional<z.ZodBoolean>;
    openWorldHint: z.ZodOptional<z.ZodBoolean>;
    readOnlyHint: z.ZodOptional<z.ZodBoolean>;
    returnDirect: z.ZodOptional<z.ZodBoolean>;
    title: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export interface ToolAnnotationsSchemaInput extends z.input<typeof ToolAnnotationsSchema> {
}
export type ToolAnnotations = z.infer<typeof ToolAnnotationsSchema>;
