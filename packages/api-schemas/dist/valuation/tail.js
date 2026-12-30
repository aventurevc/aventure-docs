// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Whether valuation evidence is measured or calculated.
 *
 * @openapiSchema ValuationTail
 * @contractShape valuation.tail
 * @contractRole canonical
 */
export const ValuationTailSchema = z.enum(["MEASURED", "CALCULATED"]);
