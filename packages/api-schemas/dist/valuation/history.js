// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationChapterSchema } from "./chapter.js";
import { ValuationHistoryLinkSchema } from "./history-link.js";
import { ValuationHistoryPointSchema } from "./history-point.js";
import { ValuationMarketHistorySchema } from "./market-history.js";
import { ValuationObservationSchema } from "./observation.js";
/**
 * A company's value over time: the values on record, the line and likely range between them, its stock market value, and the story told by those figures.
 *
 * @openapiSchema ValuationHistory
 * @contractShape valuation.history
 * @contractRole canonical
 */
export const ValuationHistorySchema = z.object({
    /** The story in parts. The first part covers the whole history. */
    chapter: z.array(ValuationChapterSchema),
    /** Structured prospectus-implied market value for a newly listed company without reported share count. */
    ipoProspectusValuation: ValuationObservationSchema.nullish(),
    /** The line and likely range between neighboring points, oldest first. None is given where stock market prices exist that are not stored. */
    link: z.array(ValuationHistoryLinkSchema),
    /** Stock market value, for a listed company with stored prices. */
    market: ValuationMarketHistorySchema.nullish(),
    /** How to read the line, the ranges and the market value. Show it with a chart. */
    note: z.string(),
    /** Values on the timeline, oldest first. */
    point: z.array(ValuationHistoryPointSchema),
});
