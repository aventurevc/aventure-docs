// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntitySchema } from "./entity.js";
import { EntityFundingDetailSchema } from "./funding-detail.js";
import { EntitySimilarityContextSchema } from "./similarity-context.js";
import { EntityUrlLinkSchema } from "./url-link.js";
const EntitySimilaritySummarySchemaDefinition = z.object({
    core: EntitySchema,
    /** Funding totals, so similar companies compare without one read each */
    fundingDetail: EntityFundingDetailSchema.nullish(),
    similarity: EntitySimilarityContextSchema,
    /** Current primary URL links, one per URL type */
    urlLink: z.array(EntityUrlLinkSchema),
});
/**
 * Short similar-entity card: core identity, current URL links, funding totals, and why it counts as similar. Use EntitySimilarityResult for full EntityList rows.
 *
 * @openapiSchema EntitySimilaritySummary
 * @endpoint GET /v1/entities/{entityId}/competitors
 * @endpoint GET /v1/entities/{entityId}/similar/summary
 * @usedBySchema EntityCompetitorLandscapeSchema
 * @usedBySchema PageEntitySimilaritySummarySchema
 * @contractShape entity.similarity-summary
 * @contractRole canonical
 */
export const EntitySimilaritySummarySchema = EntitySimilaritySummarySchemaDefinition;
//# sourceMappingURL=similarity-summary.js.map