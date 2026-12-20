import { z } from "zod/v4";
declare const McpServerMutationSchemaDefinition: z.ZodObject<{
    authType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
    bearerToken: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    enabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    endpoint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    oauthClient: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        clientId: z.ZodString;
        clientSecret: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    preset: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        APOLLO: "APOLLO";
        TREG: "TREG";
    }>, z.ZodString]> & {
        enum: {
            APOLLO: "APOLLO";
            TREG: "TREG";
        };
    }>>;
    serverKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type McpServerMutationDefinition = z.infer<typeof McpServerMutationSchemaDefinition>;
export interface McpServerMutationSchemaInput extends z.input<typeof McpServerMutationSchemaDefinition> {
}
/**
 * Create or update one remote MCP server.
 *
 * @openapiSchema McpServerMutation
 * @contractShape mcp.server-mutation
 * @contractRole canonical
 */
export declare const McpServerMutationSchema: z.ZodType<McpServerMutationDefinition, McpServerMutationSchemaInput>;
export type McpServerMutation = z.infer<typeof McpServerMutationSchema>;
export {};
