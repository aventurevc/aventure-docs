// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const McpServerAuthorizationCompletionMutationSchemaDefinition = z.object({
    /** Authorization code from the callback; absent when the server returned error */
    code: z.string().nullish(),
    /** Error code from the callback when the authorization server refused */
    error: z.string().nullish(),
    /** Issuer identifier from the callback (RFC 9207), when the server sent one */
    iss: z.string().nullish(),
    /** Per-issuer callback URI that received the redirect */
    redirectUri: z.string().nullish(),
    /** Authorization state from the callback; required */
    state: z.string(),
});
/**
 * Completes an OAuth sign-in with the callback's query parameters.
 *
 * @openapiSchema McpServerAuthorizationCompletionMutation
 * @contractShape mcp.server-authorization-completion-mutation
 * @contractRole canonical
 */
export const McpServerAuthorizationCompletionMutationSchema = McpServerAuthorizationCompletionMutationSchemaDefinition;
