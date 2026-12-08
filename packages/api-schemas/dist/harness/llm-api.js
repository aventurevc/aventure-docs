// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Language-model API format a run's calls use: Anthropic Messages, OpenAI Chat Completions, or OpenAI Responses
 *
 * @openapiSchema HarnessLlmApi
 * @contractShape harness.llm-api
 * @contractRole canonical
 */
export const HarnessLlmApiSchema = z.enum(["anthropic", "openai-chat", "openai-responses"]);
