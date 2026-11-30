import { z } from "zod/v4";
/**
 * Current state of automatic prepaid credit purchases.
 *
 * @openapiSchema BillingAutoTopUpStatus
 * @endpoint GET /v1/billing/subscription
 * @endpoint PATCH /v1/billing/additional-usage
 * @usedBySchema BillingAdditionalUsageSchema
 * @contractShape billing.auto-top-up-status
 * @contractRole canonical
 */
export declare const BillingAutoTopUpStatusSchema: z.ZodEnum<{
    AUTHENTICATION_REQUIRED: "AUTHENTICATION_REQUIRED";
    MONTHLY_LIMIT_REACHED: "MONTHLY_LIMIT_REACHED";
    OFF: "OFF";
    PAYMENT_DECLINED: "PAYMENT_DECLINED";
    PAYMENT_METHOD_REQUIRED: "PAYMENT_METHOD_REQUIRED";
    PROCESSING: "PROCESSING";
    READY: "READY";
    UNAVAILABLE: "UNAVAILABLE";
}>;
export type BillingAutoTopUpStatus = z.infer<typeof BillingAutoTopUpStatusSchema>;
//# sourceMappingURL=auto-top-up-status.d.ts.map