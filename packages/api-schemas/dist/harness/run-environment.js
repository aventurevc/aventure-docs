// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Owning API environment
 *
 * @openapiSchema HarnessRunEnvironment
 * @contractShape harness.run-environment
 * @contractRole canonical
 */
export const HarnessRunEnvironmentSchema = z.enum([
    "unassigned",
    "development",
    "staging",
    "production",
]);
