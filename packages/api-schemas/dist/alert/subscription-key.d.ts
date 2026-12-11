import { z } from "zod/v4";
declare const AlertSubscriptionKeySchemaDefinition: z.ZodObject<{
    arguments: z.ZodType<{
        alertId: string;
    }, import("./subscription-arguments.ts").AlertSubscriptionArgumentsSchemaInput, z.core.$ZodTypeInternals<{
        alertId: string;
    }, import("./subscription-arguments.ts").AlertSubscriptionArgumentsSchemaInput>>;
    delivery: z.ZodType<{
        url: string;
    }, import("../news/subscription-endpoint.ts").NewsSubscriptionEndpointSchemaInput, z.core.$ZodTypeInternals<{
        url: string;
    }, import("../news/subscription-endpoint.ts").NewsSubscriptionEndpointSchemaInput>>;
    name: z.ZodEnum<{
        "alert.triggered": "alert.triggered";
    }>;
}, z.core.$strip>;
type AlertSubscriptionKeyDefinition = z.infer<typeof AlertSubscriptionKeySchemaDefinition>;
export interface AlertSubscriptionKeySchemaInput extends z.input<typeof AlertSubscriptionKeySchemaDefinition> {
}
/**
 * Identifies one alert.triggered webhook subscription to remove.
 *
 * @openapiSchema AlertSubscriptionKey
 * @contractShape alert.subscription-key
 * @contractRole canonical
 */
export declare const AlertSubscriptionKeySchema: z.ZodType<AlertSubscriptionKeyDefinition, AlertSubscriptionKeySchemaInput>;
export type AlertSubscriptionKey = z.infer<typeof AlertSubscriptionKeySchema>;
export {};
