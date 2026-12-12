// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { DataEngineeringJobKeySchema } from "../data/engineering-job-key.js";
import { DataEngineeringJobRunStatusSchema } from "../data/engineering-job-run-status.js";
/**
 * A queued or running ingest run that is refreshing this record's filing-backed values from its public registry. Values it writes appear on later reads of the record.
 *
 * @openapiSchema SourceRefresh
 * @contractShape source.refresh
 * @contractRole canonical
 */
export const SourceRefreshSchema = z.object({
    /** The ingest job refreshing the record. */
    jobKey: DataEngineeringJobKeySchema,
    /** Data-engineering run id. */
    runId: z.uuid(),
    /** requested while the run is queued; running while it executes. */
    status: DataEngineeringJobRunStatusSchema,
});
