import { z } from "zod/v4";
/**
 * Event delivery mode
 *
 * @openapiSchema NewsSubscriptionDeliveryMode
 * @contractShape news.subscription-delivery-mode
 * @contractRole canonical
 */
export declare const NewsSubscriptionDeliveryModeSchema: z.ZodEnum<{
    webhook: "webhook";
}>;
export type NewsSubscriptionDeliveryMode = z.infer<typeof NewsSubscriptionDeliveryModeSchema>;
