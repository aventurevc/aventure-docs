// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const HelpSourceTypeSchemaKnownMembers = z.enum([
    "OPERATION",
    "SKILL",
    "PROMPT",
    "COMPLETION_GATE",
    "RESEARCH_DETAIL_TYPE",
    "RESEARCH_SNIPPET_TYPE",
    "TEXT_TYPE",
]);
/**
 * Which part of the help material a citation comes from.
 *
 * @openapiSchema HelpSourceType
 * @contractShape help.source-type
 * @contractRole canonical
 */
export const HelpSourceTypeSchema = Object.assign(z.union([HelpSourceTypeSchemaKnownMembers, z.string()]), { enum: HelpSourceTypeSchemaKnownMembers.enum });
