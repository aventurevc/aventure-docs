import { z } from "zod/v4";
declare const AlertSubscriptionSchemaDefinition: z.ZodObject<{
    arguments: z.ZodType<{
        alertId: string;
    }, import("./subscription-arguments.ts").AlertSubscriptionArgumentsSchemaInput, z.core.$ZodTypeInternals<{
        alertId: string;
    }, import("./subscription-arguments.ts").AlertSubscriptionArgumentsSchemaInput>>;
    cursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    delivery: z.ZodType<{
        mode: "webhook";
        secret: string;
        url: string;
    }, import("../news/subscription-delivery.ts").NewsSubscriptionDeliverySchemaInput, z.core.$ZodTypeInternals<{
        mode: "webhook";
        secret: string;
        url: string;
    }, import("../news/subscription-delivery.ts").NewsSubscriptionDeliverySchemaInput>>;
    name: z.ZodEnum<{
        "alert.triggered": "alert.triggered";
    }>;
    ttlMs: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
type AlertSubscriptionDefinition = z.infer<typeof AlertSubscriptionSchemaDefinition>;
export interface AlertSubscriptionSchemaInput extends z.input<typeof AlertSubscriptionSchemaDefinition> {
}
/**
 * Subscribe or refresh a push-on-match webhook subscription for alert.triggered events produced by an owned alert rule.
 *
 * @openapiSchema AlertSubscription
 * @contractShape alert.subscription
 * @contractRole canonical
 */
export declare const AlertSubscriptionSchema: z.ZodType<AlertSubscriptionDefinition, AlertSubscriptionSchemaInput>;
export type AlertSubscription = z.infer<typeof AlertSubscriptionSchema>;
export {};
