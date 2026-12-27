// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * How a run rate was turned into a yearly figure: annualized revenue or annual recurring revenue.
 *
 * @openapiSchema ValuationRevenueBasis
 * @contractShape valuation.revenue-basis
 * @contractRole canonical
 */
export const ValuationRevenueBasisSchema = z.enum([
    "ANNUALIZED_REVENUE",
    "ANNUAL_RECURRING_REVENUE",
]);
