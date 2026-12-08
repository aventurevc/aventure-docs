import { z } from "zod/v4";
/**
 * Language-model API format a run's calls use: Anthropic Messages, OpenAI Chat Completions, or OpenAI Responses
 *
 * @openapiSchema HarnessLlmApi
 * @contractShape harness.llm-api
 * @contractRole canonical
 */
export declare const HarnessLlmApiSchema: z.ZodEnum<{
    anthropic: "anthropic";
    "openai-chat": "openai-chat";
    "openai-responses": "openai-responses";
}>;
export type HarnessLlmApi = z.infer<typeof HarnessLlmApiSchema>;
