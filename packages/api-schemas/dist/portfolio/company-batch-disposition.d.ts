import { z } from "zod/v4";
/**
 * Per-entry resolution outcome during bulk portfolio import.
 *
 * @openapiSchema PortfolioCompanyBatchDisposition
 * @endpoint POST /v1/teams/{teamId}/portfolio/batch
 * @usedBySchema PortfolioCompanyBatchEntryOutcomeSchema
 * @contractShape portfolio.company-batch-disposition
 * @contractRole canonical
 */
export declare const PortfolioCompanyBatchDispositionSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type PortfolioCompanyBatchDisposition = z.infer<typeof PortfolioCompanyBatchDispositionSchema>;
//# sourceMappingURL=company-batch-disposition.d.ts.map