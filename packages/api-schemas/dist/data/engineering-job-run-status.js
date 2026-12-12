// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const DataEngineeringJobRunStatusSchemaKnownMembers = z.enum([
    "requested",
    "running",
    "succeeded",
    "failed",
    "stopped",
    "cancelled",
]);
/**
 * Current lifecycle status of a data-engineering run.
 *
 * @openapiSchema DataEngineeringJobRunStatus
 * @contractShape data.engineering-job-run-status
 * @contractRole canonical
 */
export const DataEngineeringJobRunStatusSchema = Object.assign(z.union([DataEngineeringJobRunStatusSchemaKnownMembers, z.string()]), { enum: DataEngineeringJobRunStatusSchemaKnownMembers.enum });
