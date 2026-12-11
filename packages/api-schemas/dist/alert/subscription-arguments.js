// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AlertSubscriptionArgumentsSchemaDefinition = z.object({
    /** Owned alert rule UUID whose matched events are pushed to the webhook. */
    alertId: z.uuid(),
});
/**
 * Arguments of the alert.triggered event selecting which owned alert rule to stream.
 *
 * @openapiSchema AlertSubscriptionArguments
 * @contractShape alert.subscription-arguments
 * @contractRole canonical
 */
export const AlertSubscriptionArgumentsSchema = AlertSubscriptionArgumentsSchemaDefinition;
