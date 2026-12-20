import { z } from "zod/v4";
declare const TextContentSchemaDefinition: z.ZodIntersection<z.ZodType<{
    type: string;
}, import("../content/content.ts").ContentSchemaInput, z.core.$ZodTypeInternals<{
    type: string;
}, import("../content/content.ts").ContentSchemaInput>>, z.ZodObject<{
    _meta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    annotations: z.ZodOptional<z.ZodObject<{
        audience: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            assistant: "assistant";
            user: "user";
        }>>>;
        lastModified: z.ZodOptional<z.ZodString>;
        priority: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    text: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
type TextContentDefinition = z.infer<typeof TextContentSchemaDefinition>;
export type TextContentSchemaInput = z.input<typeof TextContentSchemaDefinition>;
/**
 * @openapiSchema TextContent
 * @contractShape text.content
 * @contractRole canonical
 * @ownerModule text/content.ts
 */
export declare const TextContentSchema: z.ZodType<TextContentDefinition, TextContentSchemaInput>;
export type TextContent = z.infer<typeof TextContentSchema>;
export {};
