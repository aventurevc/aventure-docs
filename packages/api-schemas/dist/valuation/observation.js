// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityResearchPublicSourceSchema } from "../entity/research-public-source.js";
import { EntityValuationDataConfidenceSchema } from "../entity/valuation-data-confidence.js";
import { FundraiseFinancialInstrumentTypeSchema } from "../fundraise/financial-instrument-type.js";
import { FundraiseRoundLabelSchema } from "../fundraise/round-label.js";
import { ValuationBandSchema } from "./band.js";
import { ValuationDatasetSchema } from "./dataset.js";
import { ValuationEvidenceSchema } from "./evidence.js";
import { ValuationMosaicRefusalSchema } from "./mosaic-refusal.js";
import { ValuationNatureSchema } from "./nature.js";
import { ValuationObservationBasisSchema } from "./observation-basis.js";
import { ValuationObservationSourceKindSchema } from "./observation-source-kind.js";
/**
 * Single valuation observation disclosing whether it is reported, market-priced, or estimated, its valuation basis, source kind, round stage, financial instrument, normalized USD value or band, and provenance.
 *
 * @openapiSchema ValuationObservation
 * @contractShape valuation.observation
 * @contractRole canonical
 */
export const ValuationObservationSchema = z.object({
    /** Exact source amount as a plain decimal string in the native currency. */
    amount: z
        .string()
        .regex(/^-?[0-9]+(\.[0-9]+)?$/)
        .nullish(),
    /** Source-effective year, month, day, or timestamp; null when the observation is undated. */
    asOfDate: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Estimated percentile range in USD; present only when nature is ESTIMATED. */
    bandUsd: ValuationBandSchema.nullish(),
    basis: ValuationObservationBasisSchema,
    confidence: EntityValuationDataConfidenceSchema.nullish(),
    /** ISO 4217 currency of amount. */
    currency: z.string().nullish(),
    dataset: ValuationDatasetSchema.nullish(),
    detailId: z.int().nullish(),
    evidence: z.array(ValuationEvidenceSchema).nullish(),
    /** Financial instrument or vehicle (such as SAFE, Convertible Note, Preferred Stock, or Common Stock), disclosed separately from roundLabel. */
    financialInstrumentType: FundraiseFinancialInstrumentTypeSchema.nullish(),
    /** Funding round id (UUID) */
    fundraiseTransactionId: z.uuid().nullish(),
    nature: ValuationNatureSchema,
    notEstimatedReason: ValuationMosaicRefusalSchema.nullish(),
    plotDate: z.iso.date().nullish(),
    /** Normalized post-money value (or estimated median) in USD as a plain decimal string. */
    postMoneyUsd: z
        .string()
        .regex(/^-?[0-9]+(\.[0-9]+)?$/)
        .nullish(),
    publicSource: EntityResearchPublicSourceSchema.nullish(),
    roundLabel: FundraiseRoundLabelSchema.nullish(),
    secondarySale: z.boolean().nullish(),
    sourceKind: ValuationObservationSourceKindSchema,
});
