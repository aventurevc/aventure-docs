// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityCompetitorGroupSchema } from "./competitor-group.js";
import { EntitySchema } from "./entity.js";
import { EntityRelatedCompetitorSchema } from "./related-competitor.js";
import { EntitySimilaritySummarySchema } from "./similarity-summary.js";
const EntityCompetitorLandscapeSchemaDefinition = z.object({
    /** Direct competitors rolled up by canonical provider entity (or standalone product). */
    directCompetitor: z.array(EntityCompetitorGroupSchema),
    /** All public current primary Product/Service offerings of this entity. */
    productService: z.array(EntitySchema),
    /** Cross-offering deduplicated second-order competitors ranked by shared bridge count. */
    relatedCompetitor: z.array(EntityRelatedCompetitorSchema),
    /** Total count of deduplicated second-order competitors across offerings. */
    relatedTotalCount: z.int(),
    /** Lightweight similar-company summaries returned when direct and related competitors are empty. */
    similarSummary: z.array(EntitySimilaritySummarySchema),
});
/**
 * Company-level competitor landscape combining subject offerings, provider-rolled-up direct competitors, cross-offering deduplicated second-order competitors, and lightweight similar-entity summaries when curated competitors are empty.
 *
 * @openapiSchema EntityCompetitorLandscape
 * @endpoint GET /v1/entities/{entityId}/competitors
 * @contractShape entity.competitor-landscape
 * @contractRole canonical
 */
export const EntityCompetitorLandscapeSchema = EntityCompetitorLandscapeSchemaDefinition;
//# sourceMappingURL=competitor-landscape.js.map