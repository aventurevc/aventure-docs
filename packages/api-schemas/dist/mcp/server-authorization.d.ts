import { z } from "zod/v4";
declare const McpServerAuthorizationSchemaDefinition: z.ZodObject<{
    authorizationUrl: z.ZodString;
}, z.core.$strip>;
type McpServerAuthorizationDefinition = z.infer<typeof McpServerAuthorizationSchemaDefinition>;
export interface McpServerAuthorizationSchemaInput extends z.input<typeof McpServerAuthorizationSchemaDefinition> {
}
/**
 * A started OAuth sign-in; open its URL in the browser.
 *
 * @openapiSchema McpServerAuthorization
 * @contractShape mcp.server-authorization
 * @contractRole canonical
 */
export declare const McpServerAuthorizationSchema: z.ZodType<McpServerAuthorizationDefinition, McpServerAuthorizationSchemaInput>;
export type McpServerAuthorization = z.infer<typeof McpServerAuthorizationSchema>;
export {};
