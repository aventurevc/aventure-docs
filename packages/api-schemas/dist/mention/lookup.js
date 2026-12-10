// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { JobEnqueueSchema } from "../job/enqueue.js";
import { LookupJobMentionSchema } from "../lookup/job-mention.js";
import { LookupSourceReadSchema } from "../lookup/source-read.js";
import { NewsSchema } from "../news/news.js";
const MentionLookupSchemaDefinition = z.object({
    /** Present only for callers that sent Prefer: respond-async. Identifications are settled but shell filing is pending. Poll statusUrl until the lookup job completes; merge its filing outcomes by mentionType and name. */
    filing: JobEnqueueSchema.nullish(),
    /** Each distinct name: the page's own company first, then the order the source shows them, with news publishers and the page's bylined authors last. */
    mention: z.array(LookupJobMentionSchema),
    /** The stored aVenture news article the source page is, when it is one; absent otherwise. */
    news: NewsSchema.nullish(),
    /** On a shared LinkedIn or X profile lookup's source event and JSON answer: whether the server's profile policy (app.lookup-mentions.profile-auto-enrich-enabled) researches the profile at once. A caller that sends scheduleEnrichment=false and files research itself follows it. A signed-in reader's lookup also starts platform research for its new and thin records, whatever this says. Absent on every other event and lookup. */
    profileAutoEnrich: z.boolean().nullish(),
    /** Publisher reading state, available before the first name settles; a continuation is present only after its durable job commits. */
    sourceRead: LookupSourceReadSchema.nullish(),
    /** True when the page names more than this answer holds: more names than one live lookup reads, a body longer than the read limit, or a page that could not be read, whose names come only from the words its URL spells. A lookup job with maxNames reads every name. */
    truncated: z.boolean().optional(),
});
/**
 * Every company, organization, investor, and person a page or screenshot names, each identified against stored records.
 *
 * @openapiSchema MentionLookup
 * @contractShape mention.lookup
 * @contractRole canonical
 */
export const MentionLookupSchema = MentionLookupSchemaDefinition;
