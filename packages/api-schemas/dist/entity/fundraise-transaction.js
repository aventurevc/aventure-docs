// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityFundraiseInvestorJoinSchema } from "./fundraise-investor-join.js";
import { EntityFundraiseTransactionEntitySchema } from "./fundraise-transaction-entity.js";
import { EntityResearchPublicSourceSchema } from "./research-public-source.js";
import { FundraiseDataConfidenceSchema } from "../fundraise/data-confidence.js";
import { FundraiseFinancialInstrumentTypeSchema } from "../fundraise/financial-instrument-type.js";
import { FundraiseInvestmentAttributionSchema } from "../fundraise/investment-attribution.js";
import { FundraiseRoundFieldSchema } from "../fundraise/round-field.js";
import { FundraiseRoundKindSchema } from "../fundraise/round-kind.js";
import { FundraiseRoundLabelSchema } from "../fundraise/round-label.js";
/**
 * One funding round. ONE row per discrete round. An entity that raised pre-seed, seed, and Series A is THREE rows. Combined or rolled-up totals are never modeled here — total raised is a sum across rows.
 *
 * @openapiSchema EntityFundraiseTransaction
 * @contractShape entity.fundraise-transaction
 * @contractRole canonical
 */
export const EntityFundraiseTransactionSchema = z.object({
    amountRaised: z.number().int().nullish(),
    createdAt: z.iso.datetime({ offset: true }).nullish(),
    currency: z.string().nullish(),
    /** Data confidence level */
    dataConfidence: FundraiseDataConfidenceSchema.nullish(),
    /** Occurrence date for the round when known; null when unknown. Use the announcement date, otherwise the earliest source publication date announcing the round, preserving source precision. */
    dateAnnounced: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Source-stated funding completion date or instant, preserving source precision. */
    dateFundingComplete: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    dateInvestorExit: z.iso.datetime({ offset: true }).nullish(),
    entity: EntityFundraiseTransactionEntitySchema.nullish(),
    /** Source-reported financial instrument persisted for this round. */
    financialInstrumentType: FundraiseFinancialInstrumentTypeSchema.nullish(),
    /** Funding round id (UUID) */
    id: z.uuid(),
    investor: z.array(EntityFundraiseInvestorJoinSchema).nullish(),
    /** Investor-specific attribution when returned from investor-perspective investment views. amountInvested is not added to amountRaised; it is the selected investor's whole investment in this round: its joins here (one per vehicle, such as a CEA and a SAFE) summed. joinId names one of those joins. */
    investorAttribution: FundraiseInvestmentAttributionSchema.nullish(),
    /** Greater of source and distinct-investor counts; null if both are unknown. */
    investorCount: z.int().nullish(),
    /** Published page supporting this round, from its latest economic value write. */
    publicSource: EntityResearchPublicSourceSchema.nullish(),
    /** Stored source-reported investor count; null when unknown. */
    rawInvestorCount: z.int().nullish(),
    /** Stored round label, before display derivation. */
    rawRoundLabel: FundraiseRoundLabelSchema.nullish(),
    /** Display round label: the stored round label, else the calculated stage, else the SAFE or Convertible Note of a round stored without a label; absent when the stored label is only a placeholder (Series Unknown, Undisclosed) and no stage is calculated. rawRoundLabel is the stored label. */
    round: FundraiseRoundLabelSchema.nullish(),
    /** What this round is to the company: an issuer financing, a secondary sale, a take-private, or canceled. A company's latest financing is its newest listed round of kind Issuer Financing, the same choice the stored funding rollup makes. */
    roundKind: FundraiseRoundKindSchema.nullish(),
    /** Source-reported classification persisted for this round (e.g. IPO for a SPAC merger); it is not derived from the round label. */
    roundType: FundraiseRoundLabelSchema.nullish(),
    sourceAttribution: z.array(FundraiseInvestmentAttributionSchema),
    /** Proposed fields not admitted from the cited source, including dependent fields withheld to keep retained values consistent. Stored values for these fields are unchanged; do not resend the whole round. */
    unsupportedField: z.array(FundraiseRoundFieldSchema).optional(),
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
    valuationPostMoney: z.number().int().nullish(),
    valuationPreMoney: z.number().int().nullish(),
});
