import { z } from "zod/v4";
declare const McpServerAuthorizationMutationSchemaDefinition: z.ZodObject<{
    returnOrigin: z.ZodString;
}, z.core.$strip>;
type McpServerAuthorizationMutationDefinition = z.infer<typeof McpServerAuthorizationMutationSchemaDefinition>;
export interface McpServerAuthorizationMutationSchemaInput extends z.input<typeof McpServerAuthorizationMutationSchemaDefinition> {
}
/**
 * Starts an OAuth sign-in for the caller's MCP server.
 *
 * @openapiSchema McpServerAuthorizationMutation
 * @contractShape mcp.server-authorization-mutation
 * @contractRole canonical
 */
export declare const McpServerAuthorizationMutationSchema: z.ZodType<McpServerAuthorizationMutationDefinition, McpServerAuthorizationMutationSchemaInput>;
export type McpServerAuthorizationMutation = z.infer<typeof McpServerAuthorizationMutationSchema>;
export {};
