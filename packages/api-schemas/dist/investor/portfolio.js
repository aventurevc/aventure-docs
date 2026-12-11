// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PageInvestorPortfolioRecipientSchema } from "./page-portfolio-recipient.js";
import { PageInvestorPortfolioSectorSchema } from "./page-portfolio-sector.js";
import { InvestorPortfolioOutcomeSchema } from "./portfolio-outcome.js";
/**
 * Current public-detail-visible recipients of this investor's direct and current primary managed-fund participations, excluding bankruptcy proceedings and funds without public-detail visibility. Counts are distinct recipients in the selected current-status cohort, not investor holdings, dated exits, realized returns or losses. Both pages use the requested page and size independently; their totals and coverage describe the complete cohort.
 *
 * @openapiSchema InvestorPortfolio
 * @contractShape investor.portfolio
 * @contractRole canonical
 */
export const InvestorPortfolioSchema = z.object({
    /** Recipients with more than one distinct current primary industry. */
    ambiguousSectorCount: z.int(),
    /** Recipients with exactly one current primary editorial industry. */
    classifiedRecipientCount: z.int(),
    /** Database snapshot read time; not the date of an exit, closure or investment. */
    observedAt: z.iso.datetime({ offset: true }),
    outcome: InvestorPortfolioOutcomeSchema,
    /** Recipients with a recorded USD capital-raised aggregate. Its round/amount/FX coverage remains on each recipient's funding object. Not a count of known returns. */
    rankableRecipientCount: z.int(),
    /** Complete selected recipient population, paged in descending recorded funding.totalRaisedUsd order (unknown last), then entity id. Capital raised is only a declared ordering proxy, not exit consideration or investor success. Funding coverage and missing values must remain visible. Closed/inactive recipients do not establish a realized loss, cause of failure or historical rate. */
    recipient: PageInvestorPortfolioRecipientSchema,
    recipientCount: z.int(),
    /** Exclusive single-primary editorial industry groups, ordered by recipient count descending then canonical industry id. Missing and ambiguous industries are counted separately, never assigned the first tag. Page totalElements counts groups. */
    sector: PageInvestorPortfolioSectorSchema,
    /** Recipients with no current primary editorial industry. */
    unknownSectorCount: z.int(),
});
