// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityResearchPublicSourceSchema } from "../entity/research-public-source.js";
import { ValuationStatedBasisSchema } from "./stated-basis.js";
/**
 * The reported valuation, with the source's currency and valuation basis.
 *
 * @openapiSchema ValuationMosaicStated
 * @contractShape valuation.mosaic-stated
 * @contractRole canonical
 */
export const ValuationMosaicStatedSchema = z.object({
    amount: z.number(),
    basis: ValuationStatedBasisSchema,
    currency: z.string(),
    /** True when this figure is a convertible instrument valuation cap (such as a SAFE or convertible note cap) rather than a priced equity round valuation. */
    isValuationCap: z.boolean().nullish(),
    postMoneyUsd: z.number().nullish(),
    /** The published page supporting the stated valuation. */
    source: EntityResearchPublicSourceSchema.nullish(),
});
