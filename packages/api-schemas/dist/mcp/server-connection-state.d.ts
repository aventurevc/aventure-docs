import { z } from "zod/v4";
/**
 * CONNECTED when the last check listed the server's tools, AUTHORIZATION_REQUIRED when the server refused the credential, FAILED for any other failure, and UNCHECKED before the first check.
 *
 * @openapiSchema McpServerConnectionState
 * @contractShape mcp.server-connection-state
 * @contractRole canonical
 */
export declare const McpServerConnectionStateSchema: z.ZodUnion<readonly [z.ZodEnum<{
    AUTHORIZATION_REQUIRED: "AUTHORIZATION_REQUIRED";
    CONNECTED: "CONNECTED";
    FAILED: "FAILED";
    UNCHECKED: "UNCHECKED";
}>, z.ZodString]> & {
    enum: {
        AUTHORIZATION_REQUIRED: "AUTHORIZATION_REQUIRED";
        CONNECTED: "CONNECTED";
        FAILED: "FAILED";
        UNCHECKED: "UNCHECKED";
    };
};
export type McpServerConnectionState = z.infer<typeof McpServerConnectionStateSchema>;
