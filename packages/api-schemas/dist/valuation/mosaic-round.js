// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { FundraiseRoundLabelSchema } from "../fundraise/round-label.js";
import { ValuationBandSchema } from "./band.js";
import { ValuationEvidenceSchema } from "./evidence.js";
import { ValuationMosaicStatedSchema } from "./mosaic-stated.js";
const ValuationMosaicRoundSchemaDefinition = z.object({
    amountBasis: z.enum(["PRIMARY", "ANNOUNCED"]).nullish(),
    amountUsd: z.number().nullish(),
    /** Source-stated ISO year, year-month, date, or offset timestamp, preserving supplied precision. */
    date: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    datePrecision: z.enum(["DAY", "MONTH", "YEAR"]).nullish(),
    estimate: ValuationBandSchema.nullish(),
    /** What the method would estimate without this round's stated valuation. */
    estimateWithoutStated: ValuationBandSchema.nullish(),
    evidence: z.array(ValuationEvidenceSchema),
    /** Funding round id (UUID) */
    fundraiseTransactionId: z.uuid(),
    label: FundraiseRoundLabelSchema.nullish(),
    notEstimatedReason: z
        .enum([
        "NOT_A_PRICED_EQUITY_ROUND",
        "UNSUPPORTED_CURRENCY",
        "MISSING_DATE",
        "FUTURE_DATE",
        "NO_AMOUNT_OR_NEIGHBOR",
        "NO_SUPPORTED_EVIDENCE",
        "RANGE_TOO_WIDE",
    ])
        .nullish(),
    outcome: z.enum(["STATED", "ESTIMATED", "NOT_ESTIMATED"]),
    stated: ValuationMosaicStatedSchema.nullish(),
    /** True when the estimate counts a later round as evidence. */
    usesLaterInformation: z.boolean().nullish(),
});
/**
 * A round's stated valuation, estimated range, or reason not to estimate it.
 *
 * @openapiSchema ValuationMosaicRound
 * @contractShape valuation.mosaic-round
 * @contractRole canonical
 */
export const ValuationMosaicRoundSchema = ValuationMosaicRoundSchemaDefinition;
