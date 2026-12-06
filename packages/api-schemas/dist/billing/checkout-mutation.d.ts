import { z } from "zod/v4";
declare const BillingCheckoutMutationSchemaDefinition: z.ZodObject<{
    offer: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
    }>>>;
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
    uiMode: z.ZodOptional<z.ZodEnum<{
        ELEMENTS: "ELEMENTS";
        HOSTED_PAGE: "HOSTED_PAGE";
    }>>;
}, z.core.$strip>;
type BillingCheckoutMutationDefinition = z.infer<typeof BillingCheckoutMutationSchemaDefinition>;
export interface BillingCheckoutMutationSchemaInput extends z.input<typeof BillingCheckoutMutationSchemaDefinition> {
}
/**
 * Caller-selected plan and Checkout presentation for server-owned Checkout creation.
 *
 * @openapiSchema BillingCheckoutMutation
 * @endpoint POST /v1/billing/checkout-sessions
 * @contractShape billing.checkout-mutation
 * @contractRole canonical
 */
export declare const BillingCheckoutMutationSchema: z.ZodType<BillingCheckoutMutationDefinition, BillingCheckoutMutationSchemaInput>;
export type BillingCheckoutMutation = z.infer<typeof BillingCheckoutMutationSchema>;
export {};
//# sourceMappingURL=checkout-mutation.d.ts.map