import { z } from "zod/v4";
/**
 * NONE connects without a credential, BEARER sends the stored token, and OAUTH signs in through the server's authorization server.
 *
 * @openapiSchema McpServerAuthType
 * @contractShape mcp.server-auth-type
 * @contractRole canonical
 */
export declare const McpServerAuthTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    BEARER: "BEARER";
    NONE: "NONE";
    OAUTH: "OAUTH";
}>, z.ZodString]> & {
    enum: {
        BEARER: "BEARER";
        NONE: "NONE";
        OAUTH: "OAUTH";
    };
};
export type McpServerAuthType = z.infer<typeof McpServerAuthTypeSchema>;
