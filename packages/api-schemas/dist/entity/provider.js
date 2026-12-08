// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AddressSchema } from "../address/address.js";
import { EntitySchema } from "./entity.js";
import { EntityResearchDetailSchema } from "./research-detail.js";
/**
 * The current entity a fund or product/service is offered by: a fund's manager organization, a product/service's provider, through its current primary relationship to a live, publicly listed provider. Null on every other entity type.
 *
 * @openapiSchema EntityProvider
 * @contractShape entity.provider
 * @contractRole canonical
 */
export const EntityProviderSchema = z.object({
    /** Provider core. Its image is the provider's own logo, else the logo of the provider's current parent entity. */
    entity: EntitySchema,
    /** The provider's current headquarters address. */
    headquarters: AddressSchema.nullish(),
    /** Relationship linking the subject to this provider. */
    relationshipType: z.enum(["fundManagerFirm", "productService"]),
    /** Current summary research figures on the managing firm (such as firm AUM and employee count) for fund adviser subsections. */
    researchDetail: z.array(EntityResearchDetailSchema).optional(),
    /** The provider's current short overview description, when published. */
    shortDescription: z.string().nullish(),
});
