// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertEventSchema } from "./event.js";
import { AlertSubscriptionEventSchema } from "./subscription-event.js";
const AlertTriggeredEventSchemaDefinition = z.object({
    /** Opaque watermark to resume after this event. */
    cursor: z.string(),
    data: AlertEventSchema,
    /** Deterministic event ID equal to the webhook-id header. */
    eventId: z.string(),
    name: AlertSubscriptionEventSchema,
    /** Timestamp when the alert event was recorded. */
    timestamp: z.iso.datetime({ offset: true }),
});
/**
 * Signed Standard Webhooks POST body delivered when a unified alert rule matches a change.
 *
 * @openapiSchema AlertTriggeredEvent
 * @contractShape alert.triggered-event
 * @contractRole canonical
 */
export const AlertTriggeredEventSchema = AlertTriggeredEventSchemaDefinition;
