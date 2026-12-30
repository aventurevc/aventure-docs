// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationBandSchema } from "./band.js";
import { ValuationComparisonRevenueSchema } from "./comparison-revenue.js";
import { ValuationComparisonStorySchema } from "./comparison-story.js";
import { ValuationDatasetSchema } from "./dataset.js";
import { ValuationMultipleTypeSchema } from "./multiple-type.js";
import { ValuationPeerCohortSchema } from "./peer-cohort.js";
import { ValuationPublicComparisonSchema } from "./public-comparison.js";
import { ValuationPublicPeerSchema } from "./public-peer.js";
/**
 * What the company's revenue would be worth at listed companies' current prices.
 *
 * @openapiSchema ValuationPublicEquivalent
 * @contractShape valuation.public-equivalent
 * @contractRole canonical
 */
export const ValuationPublicEquivalentSchema = z.object({
    cohort: ValuationPeerCohortSchema,
    dataset: ValuationDatasetSchema,
    equityValue: ValuationBandSchema,
    industry: z.string().nullish(),
    marketValueToRevenue: ValuationBandSchema,
    /** Multiple metric used for this public comparison. */
    multipleMetric: ValuationMultipleTypeSchema.nullish(),
    peer: z.array(ValuationPublicPeerSchema),
    priceDate: z.iso.date(),
    revenue: ValuationComparisonRevenueSchema,
    stated: ValuationPublicComparisonSchema.nullish(),
    /** The comparison in words. Show its note wherever it is shown. */
    story: ValuationComparisonStorySchema.nullish(),
});
