// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamEngagementWorkflowSchemaKnownMembers = z.enum([
    "COLLECT_FINANCIALS",
    "SHARE_FINANCIALS",
    "COLLECT_PERFORMANCE_METRICS",
    "SHARE_PERFORMANCE_METRICS",
    "EXECUTE_CONTRACTS",
    "COLLECT_DOCUMENTS",
    "OTHER",
]);
/**
 * Primary workflow that a team uses its workspace for.
 *
 * @openapiSchema TeamEngagementWorkflow
 * @contractShape team.engagement-workflow
 * @contractRole canonical
 */
export const TeamEngagementWorkflowSchema = Object.assign(z.union([TeamEngagementWorkflowSchemaKnownMembers, z.string()]), { enum: TeamEngagementWorkflowSchemaKnownMembers.enum });
