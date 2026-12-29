import { z } from "zod/v4";
/**
 * An account's free API usage, separate from included plan units and charges.
 *
 * @openapiSchema BillingAdditionalUsageFreeQuota
 * @contractShape billing.additional-usage-free-quota
 * @contractRole canonical
 */
export declare const BillingAdditionalUsageFreeQuotaSchema: z.ZodObject<{
    dailyLimit: z.ZodInt;
    monthToDate: z.ZodType<{
        company: number;
        person: number;
        search: number;
        total: number;
    }, import("./additional-usage-free-units.ts").BillingAdditionalUsageFreeUnitsSchemaInput, z.core.$ZodTypeInternals<{
        company: number;
        person: number;
        search: number;
        total: number;
    }, import("./additional-usage-free-units.ts").BillingAdditionalUsageFreeUnitsSchemaInput>>;
    remaining: z.ZodInt;
    resetAt: z.ZodISODateTime;
    today: z.ZodType<{
        company: number;
        person: number;
        search: number;
        total: number;
    }, import("./additional-usage-free-units.ts").BillingAdditionalUsageFreeUnitsSchemaInput, z.core.$ZodTypeInternals<{
        company: number;
        person: number;
        search: number;
        total: number;
    }, import("./additional-usage-free-units.ts").BillingAdditionalUsageFreeUnitsSchemaInput>>;
}, z.core.$strip>;
export interface BillingAdditionalUsageFreeQuotaSchemaInput extends z.input<typeof BillingAdditionalUsageFreeQuotaSchema> {
}
export type BillingAdditionalUsageFreeQuota = z.infer<typeof BillingAdditionalUsageFreeQuotaSchema>;
