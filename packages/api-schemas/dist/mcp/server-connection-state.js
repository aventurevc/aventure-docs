// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const McpServerConnectionStateSchemaKnownMembers = z.enum([
    "CONNECTED",
    "AUTHORIZATION_REQUIRED",
    "FAILED",
    "UNCHECKED",
]);
/**
 * CONNECTED when the last check listed the server's tools, AUTHORIZATION_REQUIRED when the server refused the credential, FAILED for any other failure, and UNCHECKED before the first check.
 *
 * @openapiSchema McpServerConnectionState
 * @contractShape mcp.server-connection-state
 * @contractRole canonical
 */
export const McpServerConnectionStateSchema = Object.assign(z.union([McpServerConnectionStateSchemaKnownMembers, z.string()]), { enum: McpServerConnectionStateSchemaKnownMembers.enum });
