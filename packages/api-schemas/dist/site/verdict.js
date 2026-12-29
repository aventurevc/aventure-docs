// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SiteVerdictKindSchema } from "./verdict-kind.js";
/**
 * A saved observation of what a public homepage presents, not evidence of who owns the address.
 *
 * @openapiSchema SiteVerdict
 * @standardProblemResponse
 * @contractShape site.verdict
 * @contractRole canonical
 */
export const SiteVerdictSchema = z.object({
    /** What the observed homepage presented. */
    kind: SiteVerdictKindSchema,
});
