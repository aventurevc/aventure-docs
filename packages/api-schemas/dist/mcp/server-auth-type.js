// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const McpServerAuthTypeSchemaKnownMembers = z.enum(["NONE", "BEARER", "OAUTH"]);
/**
 * NONE connects without a credential, BEARER sends the stored token, and OAUTH signs in through the server's authorization server.
 *
 * @openapiSchema McpServerAuthType
 * @contractShape mcp.server-auth-type
 * @contractRole canonical
 */
export const McpServerAuthTypeSchema = Object.assign(z.union([McpServerAuthTypeSchemaKnownMembers, z.string()]), { enum: McpServerAuthTypeSchemaKnownMembers.enum });
