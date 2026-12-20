import { z } from "zod/v4";
declare const CallToolSchemaDefinition: z.ZodObject<{
    _meta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    arguments: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
type CallToolDefinition = z.infer<typeof CallToolSchemaDefinition>;
export interface CallToolSchemaInput extends z.input<typeof CallToolSchemaDefinition> {
}
/**
 * @openapiSchema CallToolRequest
 * @contractShape call.tool
 * @contractRole canonical
 * @ownerModule call/tool.ts
 */
export declare const CallToolSchema: z.ZodType<CallToolDefinition, CallToolSchemaInput>;
export type CallTool = z.infer<typeof CallToolSchema>;
export {};
