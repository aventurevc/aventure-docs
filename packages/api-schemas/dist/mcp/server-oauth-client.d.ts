import { z } from "zod/v4";
/**
 * OAuth client the user registered with the server's authorization server.
 *
 * @openapiSchema McpServerOAuthClient
 * @contractShape mcp.server-oauth-client
 * @contractRole canonical
 */
export declare const McpServerOAuthClientSchema: z.ZodObject<{
    clientId: z.ZodString;
    clientSecret: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface McpServerOAuthClientSchemaInput extends z.input<typeof McpServerOAuthClientSchema> {
}
export type McpServerOAuthClient = z.infer<typeof McpServerOAuthClientSchema>;
