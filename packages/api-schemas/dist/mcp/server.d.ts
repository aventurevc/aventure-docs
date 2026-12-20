import { z } from "zod/v4";
declare const McpServerSchemaDefinition: z.ZodObject<{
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
    connectionProblem: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    connectionState: z.ZodUnion<readonly [z.ZodEnum<{
        AUTHORIZATION_REQUIRED: "AUTHORIZATION_REQUIRED";
        CONNECTED: "CONNECTED";
        FAILED: "FAILED";
        UNCHECKED: "UNCHECKED";
    }>, z.ZodString]> & {
        enum: {
            AUTHORIZATION_REQUIRED: "AUTHORIZATION_REQUIRED";
            CONNECTED: "CONNECTED";
            FAILED: "FAILED";
            UNCHECKED: "UNCHECKED";
        };
    };
    createdAt: z.ZodISODateTime;
    enabled: z.ZodBoolean;
    endpoint: z.ZodString;
    id: z.ZodUUID;
    preset: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        APOLLO: "APOLLO";
        TREG: "TREG";
    }>, z.ZodString]> & {
        enum: {
            APOLLO: "APOLLO";
            TREG: "TREG";
        };
    }>>;
    serverKey: z.ZodString;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
type McpServerDefinition = z.infer<typeof McpServerSchemaDefinition>;
export interface McpServerSchemaInput extends z.input<typeof McpServerSchemaDefinition> {
}
/**
 * A remote MCP server the signed-in user connected.
 *
 * @openapiSchema McpServer
 * @contractShape mcp.server
 * @contractRole canonical
 */
export declare const McpServerSchema: z.ZodType<McpServerDefinition, McpServerSchemaInput>;
export type McpServer = z.infer<typeof McpServerSchema>;
export {};
