// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * STATED for reported revenue; ESTIMATED for a published or calculated estimate.
 *
 * @openapiSchema ValuationRevenueKind
 * @contractShape valuation.revenue-kind
 * @contractRole canonical
 */
export const ValuationRevenueKindSchema = z.enum(["STATED", "ESTIMATED"]);
