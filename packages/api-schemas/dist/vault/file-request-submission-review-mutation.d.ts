import { z } from "zod/v4";
declare const VaultFileRequestSubmissionReviewMutationSchemaDefinition: z.ZodObject<{
    decision: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        ACCEPT: "ACCEPT";
        REJECT: "REJECT";
    }>>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultFileRequestSubmissionReviewMutationDefinition = z.infer<typeof VaultFileRequestSubmissionReviewMutationSchemaDefinition>;
export interface VaultFileRequestSubmissionReviewMutationSchemaInput extends z.input<typeof VaultFileRequestSubmissionReviewMutationSchemaDefinition> {
}
/**
 * Decision input for accepting or rejecting a file-request submission
 *
 * @openapiSchema VaultFileRequestSubmissionReviewMutation
 * @contractShape vault.file-request-submission-review-mutation
 * @contractRole canonical
 */
export declare const VaultFileRequestSubmissionReviewMutationSchema: z.ZodType<VaultFileRequestSubmissionReviewMutationDefinition, VaultFileRequestSubmissionReviewMutationSchemaInput>;
export type VaultFileRequestSubmissionReviewMutation = z.infer<typeof VaultFileRequestSubmissionReviewMutationSchema>;
export {};
