import { z } from "zod/v4";
/**
 * Lifecycle state of a private workspace file request
 *
 * @openapiSchema VaultFileRequestStatus
 * @contractShape vault.file-request-status
 * @contractRole canonical
 */
export declare const VaultFileRequestStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACTIVE: "ACTIVE";
    CLOSED: "CLOSED";
    REVOKED: "REVOKED";
}>, z.ZodString]> & {
    enum: {
        ACTIVE: "ACTIVE";
        CLOSED: "CLOSED";
        REVOKED: "REVOKED";
    };
};
export type VaultFileRequestStatus = z.infer<typeof VaultFileRequestStatusSchema>;
