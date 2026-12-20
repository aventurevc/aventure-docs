// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const McpServerAuthorizationMutationSchemaDefinition = z.object({
    /** Front-end origin the browser returns to; it must be one of the configured origins */
    returnOrigin: z.string(),
});
/**
 * Starts an OAuth sign-in for the caller's MCP server.
 *
 * @openapiSchema McpServerAuthorizationMutation
 * @contractShape mcp.server-authorization-mutation
 * @contractRole canonical
 */
export const McpServerAuthorizationMutationSchema = McpServerAuthorizationMutationSchemaDefinition;
