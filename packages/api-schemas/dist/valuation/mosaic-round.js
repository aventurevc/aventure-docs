// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { FundraiseFinancialInstrumentTypeSchema } from "../fundraise/financial-instrument-type.js";
import { FundraiseRoundLabelSchema } from "../fundraise/round-label.js";
import { ValuationAmountBasisSchema } from "./amount-basis.js";
import { ValuationBandSchema } from "./band.js";
import { ValuationDatePrecisionSchema } from "./date-precision.js";
import { ValuationEvidenceSchema } from "./evidence.js";
import { ValuationMosaicOutcomeSchema } from "./mosaic-outcome.js";
import { ValuationMosaicRefusalSchema } from "./mosaic-refusal.js";
import { ValuationMosaicStatedSchema } from "./mosaic-stated.js";
import { ValuationObservationSchema } from "./observation.js";
const ValuationMosaicRoundSchemaDefinition = z.object({
    amountBasis: ValuationAmountBasisSchema.nullish(),
    amountUsd: z.number().nullish(),
    /** Agreement across independent valuation evidence pieces from 0 to 1; 1 is full agreement. */
    concordanceScore: z.number().nullish(),
    /** Source-stated ISO year, year-month, date, or offset timestamp, preserving supplied precision. */
    date: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    datePrecision: ValuationDatePrecisionSchema.nullish(),
    estimate: ValuationBandSchema.nullish(),
    /** What the method would estimate without this round's stated valuation. */
    estimateWithoutStated: ValuationBandSchema.nullish(),
    evidence: z.array(ValuationEvidenceSchema),
    /** Financial instrument or vehicle (such as SAFE, Convertible Note, Preferred Stock, or Common Stock), disclosed separately from the round stage label. */
    financialInstrumentType: FundraiseFinancialInstrumentTypeSchema.nullish(),
    /** Funding round id (UUID) */
    fundraiseTransactionId: z.uuid(),
    /** True when the round's native currency amount or stated price was converted to USD using stored ECB/World Bank reference rates. */
    fxConverted: z.boolean().nullish(),
    label: FundraiseRoundLabelSchema.nullish(),
    notEstimatedReason: ValuationMosaicRefusalSchema.nullish(),
    /** Reported or estimated observation when a round has a valuation. */
    observation: ValuationObservationSchema.nullish(),
    outcome: ValuationMosaicOutcomeSchema,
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
