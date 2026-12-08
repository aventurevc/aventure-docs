import { z } from "zod/v4";
declare const PortfolioUpdateRecipientSchemaDefinition: z.ZodObject<{
    companyName: z.ZodString;
    companyWebsite: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    fileRequestId: z.ZodUUID;
    firstViewedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    hasBouncedEmail: z.ZodBoolean;
    id: z.ZodUUID;
    lastReminderSentAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    portfolioCompanyId: z.ZodUUID;
    reminderCount: z.ZodInt;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    reviewedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    revision: z.ZodInt;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        APPROVED: "APPROVED";
        IN_PROGRESS: "IN_PROGRESS";
        NOT_STARTED: "NOT_STARTED";
        REVISION_REQUESTED: "REVISION_REQUESTED";
        SUBMITTED: "SUBMITTED";
    }>, z.ZodString]> & {
        enum: {
            APPROVED: "APPROVED";
            IN_PROGRESS: "IN_PROGRESS";
            NOT_STARTED: "NOT_STARTED";
            REVISION_REQUESTED: "REVISION_REQUESTED";
            SUBMITTED: "SUBMITTED";
        };
    };
    submittedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
type PortfolioUpdateRecipientDefinition = z.infer<typeof PortfolioUpdateRecipientSchemaDefinition>;
export interface PortfolioUpdateRecipientSchemaInput extends z.input<typeof PortfolioUpdateRecipientSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateRecipient
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/portfolio-updates/{updateId}/recipients
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint POST /v1/portfolio-updates/{updateId}/recipients
 * @usedBySchema PortfolioUpdateRecipientDetailSchema
 * @contractShape portfolio.update-recipient
 * @contractRole canonical
 */
export declare const PortfolioUpdateRecipientSchema: z.ZodType<PortfolioUpdateRecipientDefinition, PortfolioUpdateRecipientSchemaInput>;
export type PortfolioUpdateRecipient = z.infer<typeof PortfolioUpdateRecipientSchema>;
export {};
//# sourceMappingURL=update-recipient.d.ts.map