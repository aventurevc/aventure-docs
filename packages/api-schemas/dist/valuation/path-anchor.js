// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * A stated post-money valuation used to establish the company's valuation path.
 *
 * @openapiSchema ValuationPathAnchor
 * @contractShape valuation.path-anchor
 * @contractRole canonical
 */
export const ValuationPathAnchorSchema = z.object({
    /** Source-stated ISO year, year-month, date, or offset timestamp, preserving supplied precision. */
    date: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/),
    /** Funding round id (UUID) */
    fundraiseTransactionId: z.uuid(),
    postMoneyUsd: z.number(),
});
