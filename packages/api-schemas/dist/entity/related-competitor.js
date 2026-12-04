// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityComparisonSignalsSchema } from "./comparison-signals.js";
import { EntitySchema } from "./entity.js";
import { EntityRelatedCompetitorBridgeSchema } from "./related-competitor-bridge.js";
const EntityRelatedCompetitorSchemaDefinition = z.object({
    bridgeCompetitor: z.array(EntityRelatedCompetitorBridgeSchema),
    comparisonSignals: EntityComparisonSignalsSchema.nullish(),
    entity: EntitySchema,
    provider: EntitySchema.nullish(),
    sharedCount: z.int(),
});
/**
 * Deduplicated second-order competitor across a company's offerings, carrying its resolved provider, comparison signals, shared bridge count, and bridge products.
 *
 * @openapiSchema EntityRelatedCompetitor
 * @endpoint GET /v1/entities/{entityId}/competitors
 * @usedBySchema EntityCompetitorLandscapeSchema
 * @contractShape entity.related-competitor
 * @contractRole canonical
 */
export const EntityRelatedCompetitorSchema = EntityRelatedCompetitorSchemaDefinition;
//# sourceMappingURL=related-competitor.js.map