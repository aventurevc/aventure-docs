import { z } from "zod/v4";
declare const McpRemoteSchemaDefinition: z.ZodObject<{
    call: z.ZodType<{
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        arguments?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        name?: string | undefined;
    }, import("../call/tool.ts").CallToolSchemaInput, z.core.$ZodTypeInternals<{
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        arguments?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        name?: string | undefined;
    }, import("../call/tool.ts").CallToolSchemaInput>>;
}, z.core.$strip>;
type McpRemoteDefinition = z.infer<typeof McpRemoteSchemaDefinition>;
export interface McpRemoteSchemaInput extends z.input<typeof McpRemoteSchemaDefinition> {
}
/**
 * One request to a configured remote MCP tool.
 *
 * @openapiSchema McpRemote
 * @contractShape mcp.remote
 * @contractRole canonical
 */
export declare const McpRemoteSchema: z.ZodType<McpRemoteDefinition, McpRemoteSchemaInput>;
export type McpRemote = z.infer<typeof McpRemoteSchema>;
export {};
