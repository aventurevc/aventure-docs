// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultFileRequestSubmissionReviewMutationSchemaDefinition = z.object({
    /** Required review decision: ACCEPT or REJECT. */
    decision: z.enum(["ACCEPT", "REJECT"]).nullish(),
    /** Optional library folder UUID for accepted documents */
    folderId: z.uuid().nullish(),
    /** Optional reviewer note stored with the decision */
    reviewNote: z.string().max(4000).nullish(),
});
/**
 * Decision input for accepting or rejecting a file-request submission
 *
 * @openapiSchema VaultFileRequestSubmissionReviewMutation
 * @contractShape vault.file-request-submission-review-mutation
 * @contractRole canonical
 */
export const VaultFileRequestSubmissionReviewMutationSchema = VaultFileRequestSubmissionReviewMutationSchemaDefinition;
