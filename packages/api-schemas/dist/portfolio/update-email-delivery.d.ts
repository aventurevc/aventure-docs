import { z } from "zod/v4";
declare const PortfolioUpdateEmailDeliverySchemaDefinition: z.ZodObject<{
    bouncedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    companyName: z.ZodString;
    createdAt: z.ZodISODateTime;
    emailType: z.ZodUnion<readonly [z.ZodEnum<{
        CONFIRMATION: "CONFIRMATION";
        INITIAL: "INITIAL";
        INVITE: "INVITE";
        OVERDUE: "OVERDUE";
        REMINDER: "REMINDER";
        REVISION_REQUESTED: "REVISION_REQUESTED";
    }>, z.ZodString]> & {
        enum: {
            CONFIRMATION: "CONFIRMATION";
            INITIAL: "INITIAL";
            INVITE: "INVITE";
            OVERDUE: "OVERDUE";
            REMINDER: "REMINDER";
            REVISION_REQUESTED: "REVISION_REQUESTED";
        };
    };
    failureReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    recipientContactId: z.ZodUUID;
    recipientId: z.ZodUUID;
    sentAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        BOUNCED: "BOUNCED";
        FAILED: "FAILED";
        PENDING: "PENDING";
        SENT: "SENT";
        SUPPRESSED: "SUPPRESSED";
    }>, z.ZodString]> & {
        enum: {
            BOUNCED: "BOUNCED";
            FAILED: "FAILED";
            PENDING: "PENDING";
            SENT: "SENT";
            SUPPRESSED: "SUPPRESSED";
        };
    };
    subject: z.ZodString;
    toEmail: z.ZodString;
}, z.core.$strip>;
type PortfolioUpdateEmailDeliveryDefinition = z.infer<typeof PortfolioUpdateEmailDeliverySchemaDefinition>;
export interface PortfolioUpdateEmailDeliverySchemaInput extends z.input<typeof PortfolioUpdateEmailDeliverySchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateEmailDelivery
 * @endpoint GET /v1/portfolio-updates/{updateId}/emails
 * @contractShape portfolio.update-email-delivery
 * @contractRole canonical
 */
export declare const PortfolioUpdateEmailDeliverySchema: z.ZodType<PortfolioUpdateEmailDeliveryDefinition, PortfolioUpdateEmailDeliverySchemaInput>;
export type PortfolioUpdateEmailDelivery = z.infer<typeof PortfolioUpdateEmailDeliverySchema>;
export {};
//# sourceMappingURL=update-email-delivery.d.ts.map