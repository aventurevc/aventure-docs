import { z } from "zod/v4";
declare const AlertSubscriptionArgumentsSchemaDefinition: z.ZodObject<{
    alertId: z.ZodUUID;
}, z.core.$strip>;
type AlertSubscriptionArgumentsDefinition = z.infer<typeof AlertSubscriptionArgumentsSchemaDefinition>;
export interface AlertSubscriptionArgumentsSchemaInput extends z.input<typeof AlertSubscriptionArgumentsSchemaDefinition> {
}
/**
 * Arguments of the alert.triggered event selecting which owned alert rule to stream.
 *
 * @openapiSchema AlertSubscriptionArguments
 * @contractShape alert.subscription-arguments
 * @contractRole canonical
 */
export declare const AlertSubscriptionArgumentsSchema: z.ZodType<AlertSubscriptionArgumentsDefinition, AlertSubscriptionArgumentsSchemaInput>;
export type AlertSubscriptionArguments = z.infer<typeof AlertSubscriptionArgumentsSchema>;
export {};
