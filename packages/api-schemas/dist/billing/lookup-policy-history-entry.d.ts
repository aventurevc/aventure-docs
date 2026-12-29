import { z } from "zod/v4";
declare const BillingLookupPolicyHistoryEntrySchemaDefinition: z.ZodObject<{
    effectiveAt: z.ZodISODateTime;
    lookupPolicy: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        extraQueuedEnrichmentsPerUtcDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        liveEnrichmentsPerHour: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        liveEnrichmentsPerUtcDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        sharedLookupsPerMinute: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type BillingLookupPolicyHistoryEntryDefinition = z.infer<typeof BillingLookupPolicyHistoryEntrySchemaDefinition>;
export interface BillingLookupPolicyHistoryEntrySchemaInput extends z.input<typeof BillingLookupPolicyHistoryEntrySchemaDefinition> {
}
/**
 * One recorded activation that changed the published lookup limits.
 *
 * @openapiSchema BillingLookupPolicyHistoryEntry
 * @contractShape billing.lookup-policy-history-entry
 * @contractRole canonical
 */
export declare const BillingLookupPolicyHistoryEntrySchema: z.ZodType<BillingLookupPolicyHistoryEntryDefinition, BillingLookupPolicyHistoryEntrySchemaInput>;
export type BillingLookupPolicyHistoryEntry = z.infer<typeof BillingLookupPolicyHistoryEntrySchema>;
export {};
