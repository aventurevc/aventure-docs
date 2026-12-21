// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NotificationMutationSchemaDefinition = z.object({
    /** Archive the notification (true) or restore it to the current inbox (false). Not accepted by the bulk read-state update. */
    archived: z.boolean().nullish(),
    /** Mark the notification read (true) or unread (false). The bulk read-state update accepts only true. */
    read: z.boolean().nullish(),
});
/**
 * Notification mutation
 *
 * @openapiSchema NotificationMutation
 * @contractShape notification.mutation
 * @contractRole canonical
 */
export const NotificationMutationSchema = NotificationMutationSchemaDefinition;
