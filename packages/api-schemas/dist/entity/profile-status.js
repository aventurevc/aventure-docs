// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityProfileHeadlineSchema } from "./profile-headline.js";
/**
 * Read-only profile status derived from stored kind, ownership, operating status, and a Business Line's proven public controlling parent. Funding stage stays on enrichment.fundingDetail.stage.
 *
 * @openapiSchema EntityProfileStatus
 * @contractShape entity.profile-status
 * @contractRole canonical
 */
export const EntityProfileStatusSchema = z.object({
    /** Headline label for this record. */
    headline: EntityProfileHeadlineSchema,
    /** Operating status records an acquisition; null when no status is established. */
    isAcquired: z.boolean().nullish(),
    /** Stopped operating with no surviving business; null when no status is established. */
    isClosed: z.boolean().nullish(),
    /** Operating status is terminal; null when no status is established. */
    isTerminal: z.boolean().nullish(),
});
