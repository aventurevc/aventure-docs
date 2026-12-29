// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEnrichmentLookupSchema } from "../contact/enrichment-lookup.js";
import { IdentificationSchema } from "../identification/identification.js";
import { JobStateSchema } from "../job/state.js";
import { LookupJobMentionSchema } from "./job-mention.js";
import { LookupJobMutationSchema } from "./job-mutation.js";
import { LookupSourceReadSchema } from "./source-read.js";
import { NewsSchema } from "../news/news.js";
const LookupJobSchemaDefinition = z.object({
    /** Subject jobs filed with includeContact=true only: live-checked business contact details for the matched or created person once COMPLETED (reuses saved provider answers and enforces opt-out suppression on every status read); absent otherwise. */
    contact: ContactEnrichmentLookupSchema.nullish(),
    /** When the job was requested. */
    createdAt: z.iso.datetime({ offset: true }),
    /** Whether retrying the failed lookup can succeed: TERMINAL when the job judged the failure not transient, TRANSIENT when a transient failure exhausted or lacked its retry budget; absent unless state is FAILED and the job recorded that decision. */
    failureDisposition: z.enum(["TRANSIENT", "TERMINAL"]).nullish(),
    /** Why the job failed; absent unless state is FAILED. */
    failureReason: z.string().nullish(),
    /** Subject jobs only: once COMPLETED, the identification returned for source.subject by POST /v1/lookup (kind in the JSON body), including requested filing and source-claim outcomes; absent otherwise. */
    identification: IdentificationSchema.nullish(),
    /** Lookup job id. */
    jobId: z.uuid(),
    /** True when a bulk lookup returned its name bound; more names may remain. False does not prove that extraction found every name on a page. */
    limitReached: z.boolean(),
    /** Most names a bulk lookup accepts; absent for older article jobs. */
    maxNames: z.int().nullish(),
    /** Each identified company and person; bulk results are available while running. */
    mention: z.array(LookupJobMentionSchema),
    /** Distinct names found for a bulk lookup; absent on standard jobs. */
    namesFound: z.int().nullish(),
    /** Names processed so far, including per-name failures. */
    namesProcessed: z.int(),
    /** Stored article behind a shared-article lookup, when known. */
    news: NewsSchema.nullish(),
    /** Latest time at which an unfinished job still works, later attempts included. Most jobs end within minutes: keep reading the status at the Retry-After pace until the state is COMPLETED or FAILED, and start nothing else for the subject before. Absent once the job ended and on bulk lookups. */
    runsUntil: z.iso.datetime({ offset: true }).nullish(),
    /** The article the job reads or names supplied for a bulk lookup. */
    source: LookupJobMutationSchema,
    /** Reading progress for an accepted, stored lookup of a shared article, post, or profile. */
    sourceRead: LookupSourceReadSchema.nullish(),
    /** Current job state. */
    state: JobStateSchema,
    /** When the job last changed state. */
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * An async lookup job's state and, once COMPLETED, identified companies and people from its article or supplied names, or the identification of its subject.
 *
 * @openapiSchema LookupJob
 * @contractShape lookup.job
 * @contractRole canonical
 */
export const LookupJobSchema = LookupJobSchemaDefinition;
