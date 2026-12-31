// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ReasoningEffortSchemaKnownMembers = z.enum([
    "none",
    "minimal",
    "low",
    "medium",
    "high",
    "xhigh",
    "max",
]);
/**
 * Reasoning effort level, lowest to highest: `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`. A model receives the nearest level it supports.
 *
 * @openapiSchema ReasoningEffort
 * @contractShape reasoning.effort
 * @contractRole canonical
 */
export const ReasoningEffortSchema = Object.assign(z.union([ReasoningEffortSchemaKnownMembers, z.string()]), { enum: ReasoningEffortSchemaKnownMembers.enum });
