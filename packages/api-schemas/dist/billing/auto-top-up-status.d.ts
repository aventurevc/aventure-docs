import { z } from "zod/v4";
/**
 * Current state of automatic prepaid credit purchases.
 *
 * @openapiSchema BillingAutoTopUpStatus
 * @contractShape billing.auto-top-up-status
 * @contractRole canonical
 */
export declare const BillingAutoTopUpStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    AUTHENTICATION_REQUIRED: "AUTHENTICATION_REQUIRED";
    MONTHLY_LIMIT_REACHED: "MONTHLY_LIMIT_REACHED";
    OFF: "OFF";
    PAYMENT_DECLINED: "PAYMENT_DECLINED";
    PAYMENT_METHOD_REQUIRED: "PAYMENT_METHOD_REQUIRED";
    PROCESSING: "PROCESSING";
    READY: "READY";
    UNAVAILABLE: "UNAVAILABLE";
}>, z.ZodString]> & {
    enum: {
        AUTHENTICATION_REQUIRED: "AUTHENTICATION_REQUIRED";
        MONTHLY_LIMIT_REACHED: "MONTHLY_LIMIT_REACHED";
        OFF: "OFF";
        PAYMENT_DECLINED: "PAYMENT_DECLINED";
        PAYMENT_METHOD_REQUIRED: "PAYMENT_METHOD_REQUIRED";
        PROCESSING: "PROCESSING";
        READY: "READY";
        UNAVAILABLE: "UNAVAILABLE";
    };
};
export type BillingAutoTopUpStatus = z.infer<typeof BillingAutoTopUpStatusSchema>;
