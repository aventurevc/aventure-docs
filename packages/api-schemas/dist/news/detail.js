// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { NewsAnalysisRunSchema } from "./analysis-run.js";
import { NewsAnalysisSchema } from "./analysis.js";
import { NewsSchema } from "./news.js";
import { NewsResolvedEntityLinkSchema } from "./resolved-entity-link.js";
import { NewsResolvedPersonLinkSchema } from "./resolved-person-link.js";
const NewsDetailSchemaDefinition = z.object({
    /** Current shared article analysis, absent before publication. */
    analysis: NewsAnalysisSchema.nullish(),
    /** Status and times of this article's newest analysis run, without run, requester, or instruction details. Only lookupNews and getNews without includePrivate set it, and they omit it when the article has no analysis run; every other response carrying NewsDetail omits it. */
    analysisRun: NewsAnalysisRunSchema.nullish(),
    content: z.string().nullish(),
    core: NewsSchema,
    /** Resolved entity mentions — read-only display projections. News mutations attach entities only via flat entityJoinId values, never these nested objects. */
    entityMentionResolved: z.array(NewsResolvedEntityLinkSchema),
    externalId: z.string().nullish(),
    linkedContent: z.string().nullish(),
    /** Whether the entity linker completed, including an empty result. */
    linkerCompleted: z.boolean().optional(),
    /** Resolved person mentions — read-only display projections. News mutations attach people only via flat personId/personSlug values, never these nested objects. */
    personMentionResolved: z.array(NewsResolvedPersonLinkSchema),
});
/**
 * A news article with all of its detail fields.
 *
 * @openapiSchema NewsDetail
 * @contractShape news.detail
 * @contractRole canonical
 */
export const NewsDetailSchema = NewsDetailSchemaDefinition;
