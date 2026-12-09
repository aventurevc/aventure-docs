// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultFileRequestStatusSchema } from "../vault/file-request-status.js";
const TeamRequestSendOutcomeSchemaDefinition = z.object({
    enqueuedCount: z.int(),
    launchedAt: z.iso.datetime({ offset: true }).nullish(),
    requestId: z.uuid(),
    skippedCount: z.int(),
    status: VaultFileRequestStatusSchema,
});
/**
 * @openapiSchema TeamRequestSendOutcome
 * @contractShape team.request-send-outcome
 * @contractRole canonical
 */
export const TeamRequestSendOutcomeSchema = TeamRequestSendOutcomeSchemaDefinition;
