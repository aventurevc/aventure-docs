// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * auto requires cached evidence for time-sensitive queries or recent calendar dates to be captured inside a bounded UTC freshness window instead of forcing an unconditional refresh. cached permits normal cache reuse without that freshness cutoff. Explicit bypass or refresh always wins.
 *
 * @openapiSchema SearchFreshness
 * @contractShape search.freshness
 * @contractRole canonical
 */
export const SearchFreshnessSchema = z.enum(["auto", "cached"]);
