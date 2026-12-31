// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const DataEngineeringJobKeySchemaKnownMembers = z.enum([
    "rss-upsert",
    "email-action-inbox",
    "integrity-acquisition-repair",
    "agent-suggestions-refresh",
    "multiples-ingest",
    "fdic-bank-ingest",
    "ncua-credit-union-ingest",
    "insurer-ingest",
    "sec-ingest",
    "federal-award-ingest",
    "identity-ingest",
    "accelerator-portfolio-ingest",
    "public-market-ingest",
    "x-signal",
    "signal-crawl-sweep",
    "signal-priors-refresh",
    "signal-linkedin-voi",
    "signal-secondary-sweep",
    "news-intake-review-replay",
    "discourse-capture-ingest",
    "estimate-revenue-headcount",
]);
/**
 * Data-engineering job to run or inspect.
 *
 * @openapiSchema DataEngineeringJobKey
 * @contractShape data.engineering-job-key
 * @contractRole canonical
 */
export const DataEngineeringJobKeySchema = Object.assign(z.union([DataEngineeringJobKeySchemaKnownMembers, z.string()]), { enum: DataEngineeringJobKeySchemaKnownMembers.enum });
