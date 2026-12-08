import { z } from "zod/v4";
/**
 * Prepaid Pay as You Go Usage credit pack.
 *
 * @openapiSchema BillingCreditPackType
 * @contractShape billing.credit-pack-type
 * @contractRole canonical
 */
export declare const BillingCreditPackTypeSchema: z.ZodEnum<{
    USD_100: "USD_100";
    USD_25: "USD_25";
    USD_250: "USD_250";
    USD_50: "USD_50";
}>;
export type BillingCreditPackType = z.infer<typeof BillingCreditPackTypeSchema>;
