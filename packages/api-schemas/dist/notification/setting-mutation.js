// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NotificationSettingMutationSchemaDefinition = z.object({
    /** New enablement for the setting; omit to keep it */
    enabled: z.boolean().nullish(),
    /** New push delivery for the setting; omit to keep it */
    push: z.boolean().nullish(),
});
/**
 * Notification setting mutation
 *
 * @openapiSchema NotificationSettingMutation
 * @contractShape notification.setting-mutation
 * @contractRole canonical
 */
export const NotificationSettingMutationSchema = NotificationSettingMutationSchemaDefinition;
