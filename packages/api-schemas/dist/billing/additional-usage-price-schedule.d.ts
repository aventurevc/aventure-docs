import { z } from "zod/v4";
/**
 * The unit rates that apply to the signed-in account.
 *
 * @openapiSchema BillingAdditionalUsagePriceSchedule
 * @contractShape billing.additional-usage-price-schedule
 * @contractRole canonical
 */
export declare const BillingAdditionalUsagePriceScheduleSchema: z.ZodObject<{
    applicable: z.ZodType<{
        meter: {
            type: string;
            unitAmount: number;
        }[];
    }, import("./additional-usage-price-terms.ts").BillingAdditionalUsagePriceTermsSchemaInput, z.core.$ZodTypeInternals<{
        meter: {
            type: string;
            unitAmount: number;
        }[];
    }, import("./additional-usage-price-terms.ts").BillingAdditionalUsagePriceTermsSchemaInput>>;
}, z.core.$strip>;
export interface BillingAdditionalUsagePriceScheduleSchemaInput extends z.input<typeof BillingAdditionalUsagePriceScheduleSchema> {
}
export type BillingAdditionalUsagePriceSchedule = z.infer<typeof BillingAdditionalUsagePriceScheduleSchema>;
