import { z } from "zod/v4";
/**
 * Subscribable unified alert MCP event name.
 *
 * @openapiSchema AlertSubscriptionEvent
 * @contractShape alert.subscription-event
 * @contractRole canonical
 */
export declare const AlertSubscriptionEventSchema: z.ZodEnum<{
    "alert.triggered": "alert.triggered";
}>;
export type AlertSubscriptionEvent = z.infer<typeof AlertSubscriptionEventSchema>;
