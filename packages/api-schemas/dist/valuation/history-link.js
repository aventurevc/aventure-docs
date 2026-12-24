// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationHistoryLinkMethodSchema } from "./history-link-method.js";
import { ValuationHistorySampleSchema } from "./history-sample.js";
const ValuationHistoryLinkSchemaDefinition = z.object({
    /** Yearly change that joins the two values, in percent. Absent when either value is an estimate or they are less than a year apart. */
    annualGrowthPct: z.number().nullish(),
    method: ValuationHistoryLinkMethodSchema,
    /** Points to draw in order. The first and last are the two neighboring values. */
    sample: z.array(ValuationHistorySampleSchema),
});
/**
 * What the company was probably worth between two neighboring points. It is worked out afterwards from both values, so nobody paid these prices.
 *
 * @openapiSchema ValuationHistoryLink
 * @contractShape valuation.history-link
 * @contractRole canonical
 */
export const ValuationHistoryLinkSchema = ValuationHistoryLinkSchemaDefinition;
