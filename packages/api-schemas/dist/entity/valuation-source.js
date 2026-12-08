// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Where the point came from: a research detail or a funding round.
 *
 * @openapiSchema EntityValuationSource
 * @contractShape entity.valuation-source
 * @contractRole canonical
 */
export const EntityValuationSourceSchema = z.enum(["fundraiseRound", "researchDetail"]);
