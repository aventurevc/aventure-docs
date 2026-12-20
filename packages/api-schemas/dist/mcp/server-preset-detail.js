// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { McpServerAuthTypeSchema } from "./server-auth-type.js";
import { McpServerPresetSchema } from "./server-preset.js";
const McpServerPresetDetailSchemaDefinition = z.object({
    /** Default authentication mode when connecting this preset */
    authType: McpServerAuthTypeSchema,
    /** What connecting this provider does for the user */
    description: z.string(),
    /** Provider name to show */
    displayName: z.string(),
    /** Fixed HTTPS endpoint the preset connects to */
    endpoint: z.string(),
    /** Whether aVenture provides built-in managed access for this provider without your own credentials */
    managedAvailable: z.boolean().optional(),
    /** Preset to pass when connecting this provider */
    preset: McpServerPresetSchema,
    /** Every authentication mode this preset accepts when connecting your own credentials */
    supportedAuthType: z.array(McpServerAuthTypeSchema).optional(),
});
/**
 * A selectable MCP server preset.
 *
 * @openapiSchema McpServerPresetDetail
 * @contractShape mcp.server-preset-detail
 * @contractRole canonical
 */
export const McpServerPresetDetailSchema = McpServerPresetDetailSchemaDefinition;
