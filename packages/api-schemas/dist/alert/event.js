// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertEventDetailSchema } from "./event-detail.js";
import { AlertMatchReasonSchema } from "./match-reason.js";
import { AlertSignalSchema } from "./signal.js";
const AlertEventSchemaDefinition = z.object({
    /** Alert rule identifier that produced this event. */
    alertId: z.uuid(),
    /** Timestamp when this alert event was recorded. */
    createdAt: z.iso.datetime({ offset: true }),
    /** Typed summary detail of the matched item. */
    detail: AlertEventDetailSchema,
    /** Matched entity UUID when the event resolves to an entity. */
    entityId: z.uuid().nullish(),
    /** Unique alert event identifier. */
    id: z.uuid(),
    /** Structured reason explaining why the alert matched this subject. */
    matchReason: AlertMatchReasonSchema,
    /** Matched news article ID when signal is NEWS. */
    newsId: z.int().nullish(),
    /** Timestamp when the user marked this event read; null when unread. */
    readAt: z.iso.datetime({ offset: true }).nullish(),
    /** Signal family that triggered this event. */
    signal: AlertSignalSchema,
});
/**
 * One matched alert event with typed match provenance and summary detail.
 *
 * @openapiSchema AlertEvent
 * @contractShape alert.event
 * @contractRole canonical
 */
export const AlertEventSchema = AlertEventSchemaDefinition;
