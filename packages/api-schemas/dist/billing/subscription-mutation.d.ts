import { z } from "zod/v4";
declare const BillingSubscriptionMutationSchemaDefinition: z.ZodObject<{
    cancelAtPeriodEnd: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    cancelNow: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    paused: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    seatCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    subscriptionRevision: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type BillingSubscriptionMutationDefinition = z.infer<typeof BillingSubscriptionMutationSchemaDefinition>;
export interface BillingSubscriptionMutationSchemaInput extends z.input<typeof BillingSubscriptionMutationSchemaDefinition> {
}
/**
 * Merge patch of a continuing paid subscription: cancel it at the period end, cancel it immediately with proration, resume it (including one Stripe paused), or update its licensed seat count.
 *
 * @openapiSchema BillingSubscriptionMutation
 * @contractShape billing.subscription-mutation
 * @contractRole canonical
 */
export declare const BillingSubscriptionMutationSchema: z.ZodType<BillingSubscriptionMutationDefinition, BillingSubscriptionMutationSchemaInput>;
export type BillingSubscriptionMutation = z.infer<typeof BillingSubscriptionMutationSchema>;
export {};
