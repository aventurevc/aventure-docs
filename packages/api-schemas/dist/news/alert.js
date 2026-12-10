// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NewsAlertSchemaDefinition = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    /** Company whose newly linked public news alerts the caller. */
    entityId: z.uuid(),
});
/**
 * A company the caller follows for in-app news alerts. Each public article newly linked to it arrives as a notification; webhook delivery is a separate news subscription.
 *
 * @openapiSchema NewsAlert
 * @contractShape news.alert
 * @contractRole canonical
 */
export const NewsAlertSchema = NewsAlertSchemaDefinition;
