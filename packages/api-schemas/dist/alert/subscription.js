// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertSubscriptionArgumentsSchema } from "./subscription-arguments.js";
import { AlertSubscriptionEventSchema } from "./subscription-event.js";
import { NewsSubscriptionDeliverySchema } from "../news/subscription-delivery.js";
const AlertSubscriptionSchemaDefinition = z.object({
    arguments: AlertSubscriptionArgumentsSchema,
    /** Opaque watermark from an earlier grant or event to resume after; null starts from now on first subscribe and preserves position on refresh. */
    cursor: z.string().nullish(),
    delivery: NewsSubscriptionDeliverySchema,
    name: AlertSubscriptionEventSchema,
    /** Requested subscription lifetime in milliseconds; capped by server policy. */
    ttlMs: z.number().int().min(1).nullish(),
});
/**
 * Subscribe or refresh a push-on-match webhook subscription for alert.triggered events produced by an owned alert rule.
 *
 * @openapiSchema AlertSubscription
 * @contractShape alert.subscription
 * @contractRole canonical
 */
export const AlertSubscriptionSchema = AlertSubscriptionSchemaDefinition;
