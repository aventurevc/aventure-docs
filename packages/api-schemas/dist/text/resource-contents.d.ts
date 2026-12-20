import { z } from "zod/v4";
declare const TextResourceContentsSchemaDefinition: z.ZodObject<{
    _meta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    mimeType: z.ZodOptional<z.ZodString>;
    text: z.ZodOptional<z.ZodString>;
    uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
type TextResourceContentsDefinition = z.infer<typeof TextResourceContentsSchemaDefinition>;
export interface TextResourceContentsSchemaInput extends z.input<typeof TextResourceContentsSchemaDefinition> {
}
/**
 * @openapiSchema TextResourceContents
 * @contractShape text.resource-contents
 * @contractRole canonical
 * @ownerModule text/resource-contents.ts
 */
export declare const TextResourceContentsSchema: z.ZodType<TextResourceContentsDefinition, TextResourceContentsSchemaInput>;
export type TextResourceContents = z.infer<typeof TextResourceContentsSchema>;
export {};
