// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NewsSubscriptionDeliveryStatusSchemaKnownMembers = z.enum([
    "active",
    "retrying",
    "paused",
    "expired",
]);
/**
 * active delivers; retrying backs off after a failure; paused stopped after the maximum consecutive failures until the subscription is refreshed; expired passed refreshBefore and is about to be removed.
 *
 * @openapiSchema NewsSubscriptionDeliveryStatus
 * @contractShape news.subscription-delivery-status
 * @contractRole canonical
 */
export const NewsSubscriptionDeliveryStatusSchema = Object.assign(z.union([NewsSubscriptionDeliveryStatusSchemaKnownMembers, z.string()]), { enum: NewsSubscriptionDeliveryStatusSchemaKnownMembers.enum });
