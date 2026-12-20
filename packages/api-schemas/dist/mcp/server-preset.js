// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const McpServerPresetSchemaKnownMembers = z.enum(["APOLLO", "TREG"]);
/**
 * A known provider whose endpoint and authentication are fixed.
 *
 * @openapiSchema McpServerPreset
 * @contractShape mcp.server-preset
 * @contractRole canonical
 */
export const McpServerPresetSchema = Object.assign(z.union([McpServerPresetSchemaKnownMembers, z.string()]), { enum: McpServerPresetSchemaKnownMembers.enum });
