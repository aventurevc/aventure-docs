// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const McpServerAuthorizationSchemaDefinition = z.object({
    /** HTTPS authorization URL to open; its state binds the sign-in to the caller */
    authorizationUrl: z.string(),
});
/**
 * A started OAuth sign-in; open its URL in the browser.
 *
 * @openapiSchema McpServerAuthorization
 * @contractShape mcp.server-authorization
 * @contractRole canonical
 */
export const McpServerAuthorizationSchema = McpServerAuthorizationSchemaDefinition;
