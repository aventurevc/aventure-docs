import { z } from "zod/v4";
/**
 * KEEP_CAP preserves the current monthly usage cap, SET_CAP sets spendCapCents, and NO_CAP clears it. One-time purchases are outside the limit.
 *
 * @openapiSchema BillingCreditPurchaseCapDecision
 * @contractShape billing.credit-purchase-cap-decision
 * @contractRole canonical
 */
export declare const BillingCreditPurchaseCapDecisionSchema: z.ZodEnum<{
    KEEP_CAP: "KEEP_CAP";
    NO_CAP: "NO_CAP";
    SET_CAP: "SET_CAP";
}>;
export type BillingCreditPurchaseCapDecision = z.infer<typeof BillingCreditPurchaseCapDecisionSchema>;
