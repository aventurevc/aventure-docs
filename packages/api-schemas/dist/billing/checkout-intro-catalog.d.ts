import { z } from "zod/v4";
/**
 * Optional checkout-only multi-month introductory pricing offered as an alternative to a free trial on an account's first purchase.
 *
 * @openapiSchema BillingCheckoutIntroCatalog
 * @contractShape billing.checkout-intro-catalog
 * @contractRole canonical
 */
export declare const BillingCheckoutIntroCatalogSchema: z.ZodObject<{
    durationMonths: z.ZodInt;
    plan: z.ZodUnion<readonly [z.ZodEnum<{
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
    unitAmount: z.ZodNumber;
}, z.core.$strip>;
export interface BillingCheckoutIntroCatalogSchemaInput extends z.input<typeof BillingCheckoutIntroCatalogSchema> {
}
export type BillingCheckoutIntroCatalog = z.infer<typeof BillingCheckoutIntroCatalogSchema>;
