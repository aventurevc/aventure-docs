import { z } from "zod/v4";
declare const PortfolioUpdateReviewSchemaDefinition: z.ZodObject<{
    decision: z.ZodUnion<readonly [z.ZodEnum<{
        APPROVED: "APPROVED";
        REVISION_REQUESTED: "REVISION_REQUESTED";
    }>, z.ZodString]> & {
        enum: {
            APPROVED: "APPROVED";
            REVISION_REQUESTED: "REVISION_REQUESTED";
        };
    };
    expectedRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioUpdateReviewDefinition = z.infer<typeof PortfolioUpdateReviewSchemaDefinition>;
export interface PortfolioUpdateReviewSchemaInput extends z.input<typeof PortfolioUpdateReviewSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateReviewInput
 * @contractShape portfolio.update-review
 * @contractRole canonical
 */
export declare const PortfolioUpdateReviewSchema: z.ZodType<PortfolioUpdateReviewDefinition, PortfolioUpdateReviewSchemaInput>;
export type PortfolioUpdateReview = z.infer<typeof PortfolioUpdateReviewSchema>;
export {};
