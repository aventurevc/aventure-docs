// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityCompetitorGroupSchema } from "./competitor-group.js";
import { EntitySchema } from "./entity.js";
import { EntityProductServiceOfferingSchema } from "./product-service-offering.js";
const EntityProductServiceCatalogSchemaDefinition = z.object({
    /** Canonical deduplicated buyer-type tags across subject offerings. */
    buyerFacet: z.array(z.string()),
    /** Top competing providers rolled up across all subject offerings, never truncated to page 1. */
    competingProvider: z.array(EntityCompetitorGroupSchema),
    content: z.array(EntityProductServiceOfferingSchema),
    /** Top customers rolled up across subject offerings. */
    keyCustomer: z.array(EntitySchema),
    nextCursor: z.string().nullish(),
    page: z.int(),
    /** Canonical deduplicated monetization tags across subject offerings. */
    pricingFacet: z.array(z.string()),
    size: z.int(),
    totalElements: z.number().int(),
    totalPages: z.int(),
});
/**
 * Paginated Product/Service catalog for a provider company with batched offering enrichment, bounded competing alternatives, customers, screenshots, and portfolio rails.
 *
 * @openapiSchema EntityProductServiceCatalog
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @contractShape entity.product-service-catalog
 * @contractRole canonical
 */
export const EntityProductServiceCatalogSchema = EntityProductServiceCatalogSchemaDefinition;
//# sourceMappingURL=product-service-catalog.js.map