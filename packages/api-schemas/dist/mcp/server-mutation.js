// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { McpServerAuthTypeSchema } from "./server-auth-type.js";
import { McpServerOAuthClientSchema } from "./server-oauth-client.js";
import { McpServerPresetSchema } from "./server-preset.js";
const McpServerMutationSchemaDefinition = z.object({
    /** How to authenticate; defaults to NONE for a custom server */
    authType: McpServerAuthTypeSchema.nullish(),
    /** Bearer token to store encrypted; accepted on write and never returned */
    bearerToken: z.string().nullish(),
    /** Turns tool discovery and calls on or off */
    enabled: z.boolean().nullish(),
    /** HTTPS endpoint of a custom server; omit when choosing a preset */
    endpoint: z.string().nullish(),
    /** OAuth client registered with the server's authorization server; replaces any stored client and ends the current sign-in */
    oauthClient: McpServerOAuthClientSchema.nullish(),
    /** Known provider to connect; its endpoint and authentication are fixed */
    preset: McpServerPresetSchema.nullish(),
    /** Key for the server, 1 to 64 lowercase letters, digits, or hyphens starting with a letter; required on create and fixed afterwards */
    serverKey: z.string().nullish(),
});
/**
 * Create or update one remote MCP server.
 *
 * @openapiSchema McpServerMutation
 * @contractShape mcp.server-mutation
 * @contractRole canonical
 */
export const McpServerMutationSchema = McpServerMutationSchemaDefinition;
