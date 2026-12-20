// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { McpServerAuthTypeSchema } from "./server-auth-type.js";
import { McpServerConnectionStateSchema } from "./server-connection-state.js";
import { McpServerPresetSchema } from "./server-preset.js";
const McpServerSchemaDefinition = z.object({
    /** How the server authenticates its caller */
    authType: McpServerAuthTypeSchema,
    /** Short problem code of the latest failed check */
    connectionProblem: z.string().nullish(),
    /** Outcome of the latest connection check */
    connectionState: McpServerConnectionStateSchema,
    /** When the user connected the server */
    createdAt: z.iso.datetime({ offset: true }),
    /** Whether tools and calls are served for this connection */
    enabled: z.boolean(),
    /** HTTPS endpoint of the server */
    endpoint: z.string(),
    /** Identifier of this server connection */
    id: z.uuid(),
    /** Known provider this server is bound to, when it is one */
    preset: McpServerPresetSchema.nullish(),
    /** Key that selects this server on its tools and calls routes */
    serverKey: z.string(),
    /** When the connection settings last changed */
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * A remote MCP server the signed-in user connected.
 *
 * @openapiSchema McpServer
 * @contractShape mcp.server
 * @contractRole canonical
 */
export const McpServerSchema = McpServerSchemaDefinition;
