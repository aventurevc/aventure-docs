// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { CallToolSchema } from "../call/tool.js";
const McpRemoteSchemaDefinition = z.object({
    /** Upstream MCP tools/call request containing the discovered tool name and arguments. */
    call: CallToolSchema,
});
/**
 * One request to a configured remote MCP tool.
 *
 * @openapiSchema McpRemote
 * @contractShape mcp.remote
 * @contractRole canonical
 */
export const McpRemoteSchema = McpRemoteSchemaDefinition;
