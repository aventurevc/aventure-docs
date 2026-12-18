// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingSubscriptionMutationSchemaDefinition = z.object({
    /** true ends the subscription at the current period end and drops a scheduled plan change; false resumes it and restores the plan change scheduled before the cancellation. Omit to change nothing. */
    cancelAtPeriodEnd: z.boolean().nullish(),
    /** true ends the subscription immediately with proration for unused time. Mutually exclusive with cancelAtPeriodEnd and paused; false is refused. Omit to change nothing. */
    cancelNow: z.boolean().nullish(),
    /** false resumes a subscription Stripe paused because its trial ended without a payment method; add one with POST /v1/billing/portal-sessions first. The resumption starts a new billing period now and charges the plan to that card; a declined or authentication-held charge answers 409. true, or another action in the same request, is refused. Omit to change nothing. */
    paused: z.boolean().nullish(),
    /** Update the licensed seat count on an active Stripe subscription (1 to 500). Mutually exclusive with cancelAtPeriodEnd, cancelNow, and paused. Omit to change nothing. */
    seatCount: z.int().min(1).max(500).nullish(),
    /** Opaque revision last read from GET /v1/billing/subscription. When sent, PATCH /v1/billing/subscription answers 409 Conflict if the continuing subscription changed since that read. */
    subscriptionRevision: z.string().nullish(),
});
/**
 * Merge patch of a continuing paid subscription: cancel it at the period end, cancel it immediately with proration, resume it (including one Stripe paused), or update its licensed seat count.
 *
 * @openapiSchema BillingSubscriptionMutation
 * @contractShape billing.subscription-mutation
 * @contractRole canonical
 */
export const BillingSubscriptionMutationSchema = BillingSubscriptionMutationSchemaDefinition;
