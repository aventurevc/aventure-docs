import { z } from "zod/v4";
declare const ToolSchemaDefinition: z.ZodObject<{
    _meta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    annotations: z.ZodOptional<z.ZodObject<{
        destructiveHint: z.ZodOptional<z.ZodBoolean>;
        idempotentHint: z.ZodOptional<z.ZodBoolean>;
        openWorldHint: z.ZodOptional<z.ZodBoolean>;
        readOnlyHint: z.ZodOptional<z.ZodBoolean>;
        returnDirect: z.ZodOptional<z.ZodBoolean>;
        title: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    description: z.ZodOptional<z.ZodString>;
    icons: z.ZodOptional<z.ZodArray<z.ZodType<{
        mimeType?: string | undefined;
        sizes?: string[] | undefined;
        src?: string | undefined;
        theme?: string | undefined;
    }, import("../icon/icon.ts").IconSchemaInput, z.core.$ZodTypeInternals<{
        mimeType?: string | undefined;
        sizes?: string[] | undefined;
        src?: string | undefined;
        theme?: string | undefined;
    }, import("../icon/icon.ts").IconSchemaInput>>>>;
    inputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    name: z.ZodOptional<z.ZodString>;
    outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    title: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
type ToolDefinition = z.infer<typeof ToolSchemaDefinition>;
export interface ToolSchemaInput extends z.input<typeof ToolSchemaDefinition> {
}
/**
 * @openapiSchema Tool
 * @contractShape tool.tool
 * @contractRole canonical
 * @ownerModule tool/tool.ts
 */
export declare const ToolSchema: z.ZodType<ToolDefinition, ToolSchemaInput>;
export type Tool = z.infer<typeof ToolSchema>;
export {};
