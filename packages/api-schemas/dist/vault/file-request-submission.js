// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultFileRequestSubmissionSchemaDefinition = z.object({
    checklistItemId: z.uuid().nullish(),
    documentId: z.uuid().nullish(),
    fileRequestId: z.uuid(),
    id: z.uuid(),
    message: z.string().nullish(),
    reviewedAt: z.iso.datetime({ offset: true }).nullish(),
    reviewedByUserId: z.uuid().nullish(),
    reviewNote: z.string().nullish(),
    /** Review status of an external submission uploaded to a file request */
    reviewStatus: z.enum(["PENDING", "ACCEPTED", "REJECTED"]),
    submittedAt: z.iso.datetime({ offset: true }),
    submitterEmail: z.string(),
    /** Set when attributed to a verified email; null is a typed claim. */
    submitterEmailVerifiedAt: z.iso.datetime({ offset: true }).nullish(),
    submitterName: z.string().nullish(),
    vaultId: z.uuid(),
});
/**
 * External contribution uploaded to a workspace file request
 *
 * @openapiSchema VaultFileRequestSubmission
 * @contractShape vault.file-request-submission
 * @contractRole canonical
 */
export const VaultFileRequestSubmissionSchema = VaultFileRequestSubmissionSchemaDefinition;
