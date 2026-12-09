import { z } from "zod/v4";
/**
 * What a caller without a paid plan gets. `PAID_PLAN`: nothing; the operation answers 402 subscription_required until the caller subscribes. `DAILY_ALLOWANCE`: a free UTC-day allowance, then 402 subscription_required until it refills.
 *
 * @openapiSchema BillingAccessType
 * @contractShape billing.access-type
 * @contractRole canonical
 */
export declare const BillingAccessTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    DAILY_ALLOWANCE: "DAILY_ALLOWANCE";
    PAID_PLAN: "PAID_PLAN";
}>, z.ZodString]> & {
    enum: {
        DAILY_ALLOWANCE: "DAILY_ALLOWANCE";
        PAID_PLAN: "PAID_PLAN";
    };
};
export type BillingAccessType = z.infer<typeof BillingAccessTypeSchema>;
