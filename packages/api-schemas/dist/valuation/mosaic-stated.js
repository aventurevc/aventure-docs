// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityResearchPublicSourceSchema } from "../entity/research-public-source.js";
/**
 * The reported valuation, with the source's currency and valuation basis.
 *
 * @openapiSchema ValuationMosaicStated
 * @contractShape valuation.mosaic-stated
 * @contractRole canonical
 */
export const ValuationMosaicStatedSchema = z.object({
    amount: z.number(),
    basis: z.enum(["POST_MONEY", "PRE_MONEY", "ASSUMED_POST_MONEY"]),
    currency: z.string(),
    postMoneyUsd: z.number().nullish(),
    /** The published page supporting the stated valuation. */
    source: EntityResearchPublicSourceSchema.nullish(),
});
