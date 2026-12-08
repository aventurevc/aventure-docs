// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntitySchema } from "./entity.js";
import { EntityFundingDetailSchema } from "./funding-detail.js";
/**
 * Basic entity fields shown inside a funding round.
 *
 * @openapiSchema EntityFundraiseTransactionEntity
 * @contractShape entity.fundraise-transaction-entity
 * @contractRole canonical
 */
export const EntityFundraiseTransactionEntitySchema = z.object({
    /** Public buyer of the newest completed acquisition; null for announced or non-public buyers. */
    acquirer: EntitySchema.nullish(),
    core: EntitySchema,
    fundingDetail: EntityFundingDetailSchema.nullish(),
});
