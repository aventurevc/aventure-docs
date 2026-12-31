// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityPeerValuationSnapshotSchema } from "./peer-valuation-snapshot.js";
import { EntityValuationSourceSchema } from "./valuation-source.js";
import { EntityValuationSchema } from "./valuation.js";
import { ValuationRevenueBasisSchema } from "../valuation/revenue-basis.js";
import { ValuationRevenueKindSchema } from "../valuation/revenue-kind.js";
import { ValuationTypeSchema } from "../valuation/type.js";
const EntityComparablesEntrySchemaDefinition = z.object({
    /** Canonical UUID of the publicly visible acquirer entity. */
    acquirerEntityId: z.uuid().nullish(),
    /** Display name of the publicly visible acquirer entity. */
    acquirerName: z.string().nullish(),
    /** Canonical slug of the publicly visible acquirer entity. */
    acquirerSlug: z.string().nullish(),
    /** Set when annualRevenueUsd is a run rate rather than a completed year's revenue. */
    annualRevenueBasis: ValuationRevenueBasisSchema.nullish(),
    /** Date annualRevenueUsd describes; absent when aVenture calculated the estimate. */
    annualRevenueDate: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Whether annualRevenueUsd was reported or is an estimate. */
    annualRevenueKind: ValuationRevenueKindSchema.nullish(),
    /** Annual or LTM revenue in USD (reported, stated, or calibrated estimate). */
    annualRevenueUsd: z.number().nullish(),
    /** Calculated funding stage from the fundraise rollup. */
    calculatedStage: z.string().nullish(),
    /** Canonical current eligible valuation observation with its own native amount, currency, basis, date, source, and normalized USD post-money figure. */
    currentValuation: EntityValuationSchema.nullish(),
    /** EBITDA margin in percentage points. */
    ebitdaMargin: z.number().nullish(),
    /** Latest observed or calibrated headcount. */
    employeeCount: z.int().nullish(),
    /** Enterprise value in USD. */
    enterpriseValueUsd: z.number().nullish(),
    /** Canonical entity UUID. */
    entityId: z.uuid(),
    /** Enterprise value to EBITDA multiple (times). */
    evToEbitda: z.number().nullish(),
    /** Enterprise value to revenue multiple (times). */
    evToRevenue: z.number().nullish(),
    /** Primary listing exchange when available. */
    exchange: z.string().nullish(),
    /** Effective date of the latest completed acquisition or exit. */
    exitDate: z.iso.date().nullish(),
    /** Disclosed acquisition value in USD when available. */
    exitValueUsd: z.number().nullish(),
    /** Gross margin in percentage points. */
    grossMargin: z.number().nullish(),
    /** Source-stated valuation basis such as Post-Money or Pre-Money. */
    latestValuationBasis: ValuationTypeSchema.nullish(),
    /** Source-effective date of the latest valuation observation. */
    latestValuationDate: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Where the latest valuation came from: a fundraise round or a research detail. */
    latestValuationSource: EntityValuationSourceSchema.nullish(),
    /** Latest eligible post-money valuation in USD. */
    latestValuationUsd: z.number().nullish(),
    /** Canonical public entity logo URL. */
    logoUrl: z.string().nullish(),
    /** Market capitalization in USD. */
    marketCapitalizationUsd: z.number().nullish(),
    /** Dated public-market valuation with its quote date, quote source, and fundamentals; absent for entities without a listed security. */
    marketValuation: EntityPeerValuationSnapshotSchema.nullish(),
    /** Amount raised in the most recent disclosed round that is not a secondary share sale or a take-private, when in USD. */
    mostRecentRoundAmountUsd: z.number().int().nullish(),
    /** Timestamp of the most recent disclosed round that is not a secondary share sale or a take-private. */
    mostRecentRoundDate: z.iso.datetime({ offset: true }).nullish(),
    /** Display brand name of the entity. */
    nameBrand: z.string().nullish(),
    /** Current operating status such as Operating, Acquired, or Closed. */
    operatingStatus: z.string().nullish(),
    /** Revenue growth rate estimate in percentage points. */
    revenueGrowthEstimate: z.number().nullish(),
    /** Deduplicated rounds that count toward totalRaisedUsd, including rounds with no recorded amount; secondary share sales, take-privates, acquisitions and bankruptcies are not counted. */
    roundCount: z.int().nullish(),
    /** Rule of 40 score in percentage points. */
    ruleOf40: z.number().nullish(),
    /** Canonical entity slug. */
    slug: z.string(),
    /** Public listing ticker symbol when available. */
    ticker: z.string().nullish(),
    /** Cumulative USD capital the company itself raised across disclosed rounds; secondary share sales, take-privates, acquisitions and bankruptcies are not counted. */
    totalRaisedUsd: z.number().nullish(),
    /** Current ownership classifications such as Public Company or Private Owned. */
    typeOwnership: z.array(z.string()),
    /** Entity record type such as Company or Investment Firm. */
    typeRecord: z.string().nullish(),
    /** Primary current website URL. */
    websiteUrl: z.string().nullish(),
    /** Calendar year the entity was founded. */
    yearFounded: z.int().nullish(),
});
/**
 * Comparable company entry containing public core metadata, fundraise rollup, canonical current valuation, latest completed exit, and financial multiples.
 *
 * @openapiSchema EntityComparablesEntry
 * @contractShape entity.comparables-entry
 * @contractRole canonical
 */
export const EntityComparablesEntrySchema = EntityComparablesEntrySchemaDefinition;
