// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityPrecedentExitSchema } from "./precedent-exit.js";
/**
 * Completed acquisitions and IPOs with public citations, newest first within each entity.
 *
 * @openapiSchema EntityPrecedentExitList
 * @contractShape entity.precedent-exit-list
 * @contractRole canonical
 */
export const EntityPrecedentExitListSchema = z.object({
    /** Distinct cited exits in the requested five-year window. */
    exit: z.array(EntityPrecedentExitSchema),
    /** True when the list may be incomplete: an entity had more than eight valid exits of one type so only the newest eight are returned, the bounded read stopped after three pages of an entity's older events that no public citation supported, or a page's report ceiling left reports unexamined (180 reports per requested entity and page, so one deal or listing with more reports than that can set it), or the three-page cap stopped an entity's IPO reads with older listing days unread, so the page cap can leave the best IPO report undecided. A partial list is a sample, not a complete history. */
    partial: z.boolean(),
});
