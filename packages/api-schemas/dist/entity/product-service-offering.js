// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntitySchema } from "./entity.js";
import { EntityRelationshipSchema } from "./relationship.js";
import { EntityResearchPublicSourceSchema } from "./research-public-source.js";
const EntityProductServiceOfferingSchemaDefinition = z.object({
    buyerType: z.array(z.string()),
    category: z.array(z.string()),
    competingAlternative: z.array(EntityRelationshipSchema),
    customer: z.array(EntitySchema),
    entity: EntitySchema,
    monetization: z.array(z.string()),
    publicSource: EntityResearchPublicSourceSchema.nullish(),
    relationshipId: z.int().nullish(),
    screenshotUrl: z.string().nullish(),
    short: z.string().nullish(),
    totalCompetitorCount: z.int(),
    totalCustomerCount: z.int(),
    website: z.string().nullish(),
});
/**
 * Single Product/Service offering with short summary, website, offering-owned tags, latest screenshot URL, bounded competing alternatives, and batched customers.
 *
 * @openapiSchema EntityProductServiceOffering
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @usedBySchema EntityProductServiceCatalogSchema
 * @contractShape entity.product-service-offering
 * @contractRole canonical
 */
export const EntityProductServiceOfferingSchema = EntityProductServiceOfferingSchemaDefinition;
//# sourceMappingURL=product-service-offering.js.map