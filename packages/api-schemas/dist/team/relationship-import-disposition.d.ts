import { z } from "zod/v4";
/**
 * Per-entry resolution outcome during bulk portfolio import.
 *
 * @openapiSchema TeamRelationshipImportDisposition
 * @contractShape team.relationship-import-disposition
 * @contractRole canonical
 */
export declare const TeamRelationshipImportDispositionSchema: z.ZodUnion<readonly [z.ZodEnum<{
    CREATED: "CREATED";
    INVALID: "INVALID";
    MATCHED_EXISTING: "MATCHED_EXISTING";
    SKIPPED_DUPLICATE: "SKIPPED_DUPLICATE";
    UPDATED: "UPDATED";
    WOULD_CREATE: "WOULD_CREATE";
    WOULD_UPDATE: "WOULD_UPDATE";
}>, z.ZodString]> & {
    enum: {
        CREATED: "CREATED";
        INVALID: "INVALID";
        MATCHED_EXISTING: "MATCHED_EXISTING";
        SKIPPED_DUPLICATE: "SKIPPED_DUPLICATE";
        UPDATED: "UPDATED";
        WOULD_CREATE: "WOULD_CREATE";
        WOULD_UPDATE: "WOULD_UPDATE";
    };
};
export type TeamRelationshipImportDisposition = z.infer<typeof TeamRelationshipImportDispositionSchema>;
/**
 * @deprecated Use TeamRelationshipImportDispositionSchema instead.
 * @openapiSchema TeamRelationshipImportDisposition
 * @contractShape team.relationship-import-disposition
 * @contractRole projection
 */
export { TeamRelationshipImportDispositionSchema as PortfolioCompanyBatchDispositionSchema, type TeamRelationshipImportDisposition as PortfolioCompanyBatchDisposition, };
