import { z } from "zod/v4";
declare const ListToolsResultSchemaDefinition: z.ZodObject<{
    _meta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    nextCursor: z.ZodOptional<z.ZodString>;
    tools: z.ZodOptional<z.ZodArray<z.ZodType<{
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            destructiveHint?: boolean | undefined;
            idempotentHint?: boolean | undefined;
            openWorldHint?: boolean | undefined;
            readOnlyHint?: boolean | undefined;
            returnDirect?: boolean | undefined;
            title?: string | undefined;
        } | undefined;
        description?: string | undefined;
        icons?: {
            mimeType?: string | undefined;
            sizes?: string[] | undefined;
            src?: string | undefined;
            theme?: string | undefined;
        }[] | undefined;
        inputSchema?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        name?: string | undefined;
        outputSchema?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        title?: string | undefined;
    }, import("../tool/tool.ts").ToolSchemaInput, z.core.$ZodTypeInternals<{
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            destructiveHint?: boolean | undefined;
            idempotentHint?: boolean | undefined;
            openWorldHint?: boolean | undefined;
            readOnlyHint?: boolean | undefined;
            returnDirect?: boolean | undefined;
            title?: string | undefined;
        } | undefined;
        description?: string | undefined;
        icons?: {
            mimeType?: string | undefined;
            sizes?: string[] | undefined;
            src?: string | undefined;
            theme?: string | undefined;
        }[] | undefined;
        inputSchema?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        name?: string | undefined;
        outputSchema?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        title?: string | undefined;
    }, import("../tool/tool.ts").ToolSchemaInput>>>>;
}, z.core.$strip>;
type ListToolsResultDefinition = z.infer<typeof ListToolsResultSchemaDefinition>;
export interface ListToolsResultSchemaInput extends z.input<typeof ListToolsResultSchemaDefinition> {
}
/**
 * @openapiSchema ListToolsResult
 * @contractShape list.tools-result
 * @contractRole canonical
 * @ownerModule list/tools-result.ts
 */
export declare const ListToolsResultSchema: z.ZodType<ListToolsResultDefinition, ListToolsResultSchemaInput>;
export type ListToolsResult = z.infer<typeof ListToolsResultSchema>;
export {};
