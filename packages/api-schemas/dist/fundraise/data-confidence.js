// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Fundraise data confidence label
 *
 * @openapiSchema FundraiseDataConfidence
 * @contractShape fundraise.data-confidence
 * @contractRole canonical
 */
export const FundraiseDataConfidenceSchema = z.enum(["High", "Medium", "Low", "Verified"]);
