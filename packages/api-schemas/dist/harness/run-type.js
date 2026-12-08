// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Research run kind: a caller-filed research request or a narrower scheduled run
 *
 * @openapiSchema HarnessRunType
 * @contractShape harness.run-type
 * @contractRole canonical
 */
export const HarnessRunTypeSchema = z.enum(["ENRICHMENT", "TASK"]);
