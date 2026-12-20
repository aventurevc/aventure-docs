// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * OAuth client the user registered with the server's authorization server.
 *
 * @openapiSchema McpServerOAuthClient
 * @contractShape mcp.server-oauth-client
 * @contractRole canonical
 */
export const McpServerOAuthClientSchema = z.object({
    /** Client ID; an empty string removes the stored client */
    clientId: z.string(),
    /** Client secret for a confidential client; accepted on write, never returned */
    clientSecret: z.string().nullish(),
});
