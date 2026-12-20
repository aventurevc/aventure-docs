import { z } from "zod/v4";
declare const McpServerPresetDetailSchemaDefinition: z.ZodObject<{
    authType: z.ZodUnion<readonly [z.ZodEnum<{
        BEARER: "BEARER";
        NONE: "NONE";
        OAUTH: "OAUTH";
    }>, z.ZodString]> & {
        enum: {
            BEARER: "BEARER";
            NONE: "NONE";
            OAUTH: "OAUTH";
        };
    };
    description: z.ZodString;
    displayName: z.ZodString;
    endpoint: z.ZodString;
    managedAvailable: z.ZodOptional<z.ZodBoolean>;
    preset: z.ZodUnion<readonly [z.ZodEnum<{
        APOLLO: "APOLLO";
        TREG: "TREG";
    }>, z.ZodString]> & {
        enum: {
            APOLLO: "APOLLO";
            TREG: "TREG";
        };
    };
    supportedAuthType: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        BEARER: "BEARER";
        NONE: "NONE";
        OAUTH: "OAUTH";
    }>, z.ZodString]> & {
        enum: {
            BEARER: "BEARER";
            NONE: "NONE";
            OAUTH: "OAUTH";
        };
    }>>;
}, z.core.$strip>;
type McpServerPresetDetailDefinition = z.infer<typeof McpServerPresetDetailSchemaDefinition>;
export interface McpServerPresetDetailSchemaInput extends z.input<typeof McpServerPresetDetailSchemaDefinition> {
}
/**
 * A selectable MCP server preset.
 *
 * @openapiSchema McpServerPresetDetail
 * @contractShape mcp.server-preset-detail
 * @contractRole canonical
 */
export declare const McpServerPresetDetailSchema: z.ZodType<McpServerPresetDetailDefinition, McpServerPresetDetailSchemaInput>;
export type McpServerPresetDetail = z.infer<typeof McpServerPresetDetailSchema>;
export {};
