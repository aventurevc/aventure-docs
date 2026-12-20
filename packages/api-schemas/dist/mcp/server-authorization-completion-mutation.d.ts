import { z } from "zod/v4";
declare const McpServerAuthorizationCompletionMutationSchemaDefinition: z.ZodObject<{
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    iss: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    redirectUri: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    state: z.ZodString;
}, z.core.$strip>;
type McpServerAuthorizationCompletionMutationDefinition = z.infer<typeof McpServerAuthorizationCompletionMutationSchemaDefinition>;
export interface McpServerAuthorizationCompletionMutationSchemaInput extends z.input<typeof McpServerAuthorizationCompletionMutationSchemaDefinition> {
}
/**
 * Completes an OAuth sign-in with the callback's query parameters.
 *
 * @openapiSchema McpServerAuthorizationCompletionMutation
 * @contractShape mcp.server-authorization-completion-mutation
 * @contractRole canonical
 */
export declare const McpServerAuthorizationCompletionMutationSchema: z.ZodType<McpServerAuthorizationCompletionMutationDefinition, McpServerAuthorizationCompletionMutationSchemaInput>;
export type McpServerAuthorizationCompletionMutation = z.infer<typeof McpServerAuthorizationCompletionMutationSchema>;
export {};
