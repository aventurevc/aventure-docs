// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingCheckoutSettlementSchemaDefinition = z.object({
    /** Stripe Checkout Session id of the settled attempt; present only when settled is true */
    checkoutSessionId: z.string().nullish(),
    /** Whether this attempt's payment settled into the subscription */
    settled: z.boolean(),
});
/**
 * True only when the caller's retained Checkout attempt completed with its payment settled and its Session, Customer, and currently entitled subscription agree.
 *
 * @openapiSchema BillingCheckoutSettlement
 * @contractShape billing.checkout-settlement
 * @contractRole canonical
 */
export const BillingCheckoutSettlementSchema = BillingCheckoutSettlementSchemaDefinition;
