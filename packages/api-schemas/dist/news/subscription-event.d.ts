import { z } from "zod/v4";
/**
 * Subscribable event name
 *
 * @openapiSchema NewsSubscriptionEvent
 * @contractShape news.subscription-event
 * @contractRole canonical
 */
export declare const NewsSubscriptionEventSchema: z.ZodEnum<{
    "entity.news.published": "entity.news.published";
}>;
export type NewsSubscriptionEvent = z.infer<typeof NewsSubscriptionEventSchema>;
