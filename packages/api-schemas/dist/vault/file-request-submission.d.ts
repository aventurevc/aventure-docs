import { z } from "zod/v4";
declare const VaultFileRequestSubmissionSchemaDefinition: z.ZodObject<{
    checklistItemId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    fileRequestId: z.ZodUUID;
    id: z.ZodUUID;
    message: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    reviewedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    reviewedByUserId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    reviewStatus: z.ZodEnum<{
        ACCEPTED: "ACCEPTED";
        PENDING: "PENDING";
        REJECTED: "REJECTED";
    }>;
    submittedAt: z.ZodISODateTime;
    submitterEmail: z.ZodString;
    submitterEmailVerifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    submitterName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    vaultId: z.ZodUUID;
}, z.core.$strip>;
type VaultFileRequestSubmissionDefinition = z.infer<typeof VaultFileRequestSubmissionSchemaDefinition>;
export interface VaultFileRequestSubmissionSchemaInput extends z.input<typeof VaultFileRequestSubmissionSchemaDefinition> {
}
/**
 * External contribution uploaded to a workspace file request
 *
 * @openapiSchema VaultFileRequestSubmission
 * @contractShape vault.file-request-submission
 * @contractRole canonical
 */
export declare const VaultFileRequestSubmissionSchema: z.ZodType<VaultFileRequestSubmissionDefinition, VaultFileRequestSubmissionSchemaInput>;
export type VaultFileRequestSubmission = z.infer<typeof VaultFileRequestSubmissionSchema>;
export {};
