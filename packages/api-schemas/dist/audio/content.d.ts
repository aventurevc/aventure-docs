import { z } from "zod/v4";
declare const AudioContentSchemaDefinition: z.ZodIntersection<z.ZodType<{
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
type AudioContentDefinition = z.infer<typeof AudioContentSchemaDefinition>;
export type AudioContentSchemaInput = z.input<typeof AudioContentSchemaDefinition>;
/**
 * @openapiSchema AudioContent
 * @contractShape audio.content
 * @contractRole canonical
 * @ownerModule audio/content.ts
 */
export declare const AudioContentSchema: z.ZodType<AudioContentDefinition, AudioContentSchemaInput>;
export type AudioContent = z.infer<typeof AudioContentSchema>;
export {};
