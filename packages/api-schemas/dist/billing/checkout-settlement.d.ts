import { z } from "zod/v4";
declare const BillingCheckoutSettlementSchemaDefinition: z.ZodObject<{
    checkoutSessionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    settled: z.ZodBoolean;
}, z.core.$strip>;
type BillingCheckoutSettlementDefinition = z.infer<typeof BillingCheckoutSettlementSchemaDefinition>;
export interface BillingCheckoutSettlementSchemaInput extends z.input<typeof BillingCheckoutSettlementSchemaDefinition> {
}
/**
 * True only when the caller's retained Checkout attempt completed with its payment settled and its Session, Customer, and currently entitled subscription agree.
 *
 * @openapiSchema BillingCheckoutSettlement
 * @contractShape billing.checkout-settlement
 * @contractRole canonical
 */
export declare const BillingCheckoutSettlementSchema: z.ZodType<BillingCheckoutSettlementDefinition, BillingCheckoutSettlementSchemaInput>;
export type BillingCheckoutSettlement = z.infer<typeof BillingCheckoutSettlementSchema>;
export {};
