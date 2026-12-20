import { z } from "zod/v4";
declare const ImageContentSchemaDefinition: z.ZodIntersection<z.ZodType<{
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
    data: z.ZodOptional<z.ZodString>;
    mimeType: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
type ImageContentDefinition = z.infer<typeof ImageContentSchemaDefinition>;
export type ImageContentSchemaInput = z.input<typeof ImageContentSchemaDefinition>;
/**
 * @openapiSchema ImageContent
 * @contractShape image.content
 * @contractRole canonical
 * @ownerModule image/content.ts
 */
export declare const ImageContentSchema: z.ZodType<ImageContentDefinition, ImageContentSchemaInput>;
export type ImageContent = z.infer<typeof ImageContentSchema>;
export {};
