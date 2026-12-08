// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Subscribable event name
 *
 * @openapiSchema NewsSubscriptionEvent
 * @contractShape news.subscription-event
 * @contractRole canonical
 */
export const NewsSubscriptionEventSchema = z.enum(["entity.news.published"]);
