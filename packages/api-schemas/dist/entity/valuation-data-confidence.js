// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Confidence tier for this data point.
 *
 * @openapiSchema EntityValuationDataConfidence
 * @contractShape entity.valuation-data-confidence
 * @contractRole canonical
 */
export const EntityValuationDataConfidenceSchema = z.enum(["low", "medium", "high"]);
