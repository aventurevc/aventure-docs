// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityAcquisitionSchema } from "../entity/acquisition.js";
import { EntityFundraiseTransactionSchema } from "../entity/fundraise-transaction.js";
import { ExternalSocialPostListSchema } from "../external/social-post-list.js";
import { FollowedActivityTypeSchema } from "./activity-type.js";
const FollowedActivitySchemaDefinition = z.object({
    /** The acquisition; the followed company is its acquirer or its acquired company. Set only when type is ACQUISITION. */
    acquisition: EntityAcquisitionSchema.nullish(),
    /** The announced round. Set only when type is FUNDRAISE. */
    fundraiseRound: EntityFundraiseTransactionSchema.nullish(),
    /** When the event happened, in UTC: the announcement time of a round, the effective date of an acquisition, or the publication time of a post. A date-only event reads as the start of its day. */
    occurredAt: z.iso.datetime({ offset: true }),
    /** The caller's saved list that most recently added the followed company; absent when the company is followed only through a news alert. */
    savedListId: z.int().nullish(),
    /** An x.com or reddit.com post the followed company wrote or that mentions it. Set only when type is SOCIAL. */
    socialPost: ExternalSocialPostListSchema.nullish(),
    /** Which event this row reports; picks the populated field. */
    type: FollowedActivityTypeSchema,
});
/**
 * One recent event at a company the signed-in user follows. Exactly one of fundraiseRound, acquisition, or socialPost is set, matching type.
 *
 * @openapiSchema FollowedActivity
 * @contractShape followed.activity
 * @contractRole canonical
 */
export const FollowedActivitySchema = FollowedActivitySchemaDefinition;
