import { z } from "zod/v4";
/**
 * Canonical paid billing plan code offered by aVenture.
 *
 * @openapiSchema BillingPlanType
 * @contractShape billing.plan-type
 * @contractRole canonical
 */
export declare const BillingPlanTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    PLUS_MONTHLY: "PLUS_MONTHLY";
    PLUS_YEARLY: "PLUS_YEARLY";
    PRO_MONTHLY: "PRO_MONTHLY";
    PRO_YEARLY: "PRO_YEARLY";
    PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
    STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
    UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
}>, z.ZodString]> & {
    enum: {
        PLUS_MONTHLY: "PLUS_MONTHLY";
        PLUS_YEARLY: "PLUS_YEARLY";
        PRO_MONTHLY: "PRO_MONTHLY";
        PRO_YEARLY: "PRO_YEARLY";
        PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
        STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
        UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
    };
};
export type BillingPlanType = z.infer<typeof BillingPlanTypeSchema>;
