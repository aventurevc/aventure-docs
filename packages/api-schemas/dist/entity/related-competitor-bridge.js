// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntitySchema } from "./entity.js";
const EntityRelatedCompetitorBridgeSchemaDefinition = z.object({
    product: EntitySchema,
    provider: EntitySchema.nullish(),
});
/**
 * Direct competitor product and its resolved provider bridging to a related rival.
 *
 * @openapiSchema EntityRelatedCompetitorBridge
 * @endpoint GET /v1/entities/{entityId}/competitors
 * @usedBySchema EntityRelatedCompetitorSchema
 * @contractShape entity.related-competitor-bridge
 * @contractRole canonical
 */
export const EntityRelatedCompetitorBridgeSchema = EntityRelatedCompetitorBridgeSchemaDefinition;
//# sourceMappingURL=related-competitor-bridge.js.map