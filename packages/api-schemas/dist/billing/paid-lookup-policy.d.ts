import { z } from "zod/v4";
/**
 * Lookup and enrichment limits for Pro subscribers.
 *
 * @openapiSchema BillingPaidLookupPolicy
 * @contractShape billing.paid-lookup-policy
 * @contractRole canonical
 */
export declare const BillingPaidLookupPolicySchema: z.ZodObject<{
    extraQueuedEnrichmentsPerUtcDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    liveEnrichmentsPerHour: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    liveEnrichmentsPerUtcDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    sharedLookupsPerMinute: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
export interface BillingPaidLookupPolicySchemaInput extends z.input<typeof BillingPaidLookupPolicySchema> {
}
export type BillingPaidLookupPolicy = z.infer<typeof BillingPaidLookupPolicySchema>;
