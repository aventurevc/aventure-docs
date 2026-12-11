// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Subscribable unified alert MCP event name.
 *
 * @openapiSchema AlertSubscriptionEvent
 * @contractShape alert.subscription-event
 * @contractRole canonical
 */
export const AlertSubscriptionEventSchema = z.enum(["alert.triggered"]);
