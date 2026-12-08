// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { NewsResolvedEntityLinkSchema } from "./resolved-entity-link.js";
import { NewsResolvedPersonLinkSchema } from "./resolved-person-link.js";
const NewsTitleMentionSchemaDefinition = z.object({
    /** Exclusive UTF-16 end offset into News.title. */
    end: z.int().min(1),
    entity: NewsResolvedEntityLinkSchema.nullish(),
    person: NewsResolvedPersonLinkSchema.nullish(),
    /** Inclusive UTF-16 start offset into News.title. */
    start: z.int().min(0),
});
/**
 * A linked record's current name in the exact article title; exactly one record is set.
 *
 * @openapiSchema NewsTitleMention
 * @contractShape news.title-mention
 * @contractRole canonical
 */
export const NewsTitleMentionSchema = NewsTitleMentionSchemaDefinition;
