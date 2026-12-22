// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationPathAnchorSchema } from "./path-anchor.js";
/**
 * The nearest earlier and later stated valuations used for the company path.
 *
 * @openapiSchema ValuationCompanyPath
 * @contractShape valuation.company-path
 * @contractRole canonical
 */
export const ValuationCompanyPathSchema = z.object({
    earlier: ValuationPathAnchorSchema.nullish(),
    later: ValuationPathAnchorSchema.nullish(),
});
