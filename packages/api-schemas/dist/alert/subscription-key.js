// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertSubscriptionArgumentsSchema } from "./subscription-arguments.js";
import { AlertSubscriptionEventSchema } from "./subscription-event.js";
import { NewsSubscriptionEndpointSchema } from "../news/subscription-endpoint.js";
const AlertSubscriptionKeySchemaDefinition = z.object({
    arguments: AlertSubscriptionArgumentsSchema,
    delivery: NewsSubscriptionEndpointSchema,
    name: AlertSubscriptionEventSchema,
});
/**
 * Identifies one alert.triggered webhook subscription to remove.
 *
 * @openapiSchema AlertSubscriptionKey
 * @contractShape alert.subscription-key
 * @contractRole canonical
 */
export const AlertSubscriptionKeySchema = AlertSubscriptionKeySchemaDefinition;
