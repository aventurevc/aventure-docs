// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationRevenueKindSchema } from "./revenue-kind.js";
const ValuationComparisonRevenueSchemaDefinition = z.object({
    amountUsd: z.number(),
    kind: ValuationRevenueKindSchema,
    periodEnd: z.iso.date(),
});
/**
 * The company's annual revenue used in the comparison and the period it covers.
 *
 * @openapiSchema ValuationComparisonRevenue
 * @contractShape valuation.comparison-revenue
 * @contractRole canonical
 */
export const ValuationComparisonRevenueSchema = ValuationComparisonRevenueSchemaDefinition;
