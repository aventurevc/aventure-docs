// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityComparisonSignalsSchema } from "./comparison-signals.js";
import { EntitySchema } from "./entity.js";
const EntityCompetitorGroupSchemaDefinition = z.object({
    comparisonSignals: EntityComparisonSignalsSchema.nullish(),
    competitorProduct: z.array(EntitySchema),
    evidenceCount: z.int(),
    matchedOffering: z.array(EntitySchema),
    provider: EntitySchema,
});
/**
 * Provider-rolled-up direct competitor holding provider core, comparison signals, matching rival products, and matched subject offerings.
 *
 * @openapiSchema EntityCompetitorGroup
 * @endpoint GET /v1/entities/{entityId}/competitors
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @usedBySchema EntityCompetitorLandscapeSchema
 * @usedBySchema EntityProductServiceCatalogSchema
 * @contractShape entity.competitor-group
 * @contractRole canonical
 */
export const EntityCompetitorGroupSchema = EntityCompetitorGroupSchemaDefinition;
//# sourceMappingURL=competitor-group.js.map