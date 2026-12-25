// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationHistoryPointKindSchema } from "./history-point-kind.js";
const ValuationHistoryPointSchemaDefinition = z.object({
    /** The date as recorded, which may be only a month or a year. */
    date: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/),
    /** The funding round behind a private value. */
    fundraiseTransactionId: z.uuid().nullish(),
    /** 90th percentile of an estimated value. */
    highUsd: z.number().nullish(),
    kind: ValuationHistoryPointKindSchema,
    /** 10th percentile of an estimated value. */
    lowUsd: z.number().nullish(),
    /** The day to draw: the middle of a recorded month or year. */
    plotDate: z.iso.date(),
    /** True when the value was set by existing holders selling shares, so the company raised nothing. Absent otherwise. */
    secondarySale: z.boolean().nullish(),
    /** The value or range as it should read, such as $45.6B or $1.3B–$5.6B. */
    valueText: z.string(),
    /** The stated value, or the middle of the estimated range. */
    valueUsd: z.number(),
});
/**
 * A company's value on one date, with a range when the value is estimated.
 *
 * @openapiSchema ValuationHistoryPoint
 * @contractShape valuation.history-point
 * @contractRole canonical
 */
export const ValuationHistoryPointSchema = ValuationHistoryPointSchemaDefinition;
