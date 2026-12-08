import { z } from "zod/v4";
/**
 * @openapiSchema BillingRecurringPrice
 * @contractShape billing.recurring-price
 * @contractRole canonical
 */
export declare const BillingRecurringPriceSchema: z.ZodObject<{
    cadence: z.ZodString;
    currency: z.ZodString;
    unitAmount: z.ZodNumber;
}, z.core.$strip>;
export interface BillingRecurringPriceSchemaInput extends z.input<typeof BillingRecurringPriceSchema> {
}
export type BillingRecurringPrice = z.infer<typeof BillingRecurringPriceSchema>;
