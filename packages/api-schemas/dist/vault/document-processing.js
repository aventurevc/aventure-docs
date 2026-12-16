// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultDocumentProcessingSchemaDefinition = z.object({
    completedAt: z.iso.datetime({ offset: true }).nullish(),
    createdAt: z.iso.datetime({ offset: true }),
    documentId: z.uuid(),
    errorCode: z.string().nullish(),
    errorDetail: z.string().nullish(),
    generation: z.int(),
    /** Background processing job id when one has been filed */
    jobId: z.uuid().nullish(),
    policyRevision: z.int(),
    /** Preparation result for one processing generation */
    processingOutcome: z.enum(["PENDING", "SUCCEEDED", "UNSUPPORTED", "FAILED"]),
    /** True when this unpublished version can accept a processing retry */
    retryable: z.boolean(),
    /** Security scan result for one processing generation */
    scanOutcome: z.enum(["PENDING", "CLEAN", "INFECTED", "UNAVAILABLE", "FAILED"]),
    scanValidUntil: z.iso.datetime({ offset: true }).nullish(),
    versionId: z.uuid(),
});
/**
 * @openapiSchema VaultDocumentProcessing
 * @contractShape vault.document-processing
 * @contractRole canonical
 */
export const VaultDocumentProcessingSchema = VaultDocumentProcessingSchemaDefinition;
