// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { NotificationSettingCategorySchema } from "./setting-category.js";
import { NotificationSettingTypeSchema } from "./setting-type.js";
const NotificationSettingSchemaDefinition = z.object({
    /** Whether this notification is delivered and its setting can be changed. */
    available: z.boolean(),
    /** Settings section this notification belongs to */
    category: NotificationSettingCategorySchema,
    /** Whether this notification is enabled for the user */
    enabled: z.boolean(),
    /** Human-readable setting label */
    label: z.string(),
    /** Whether an enabled notification also pushes to the user's Apple devices */
    push: z.boolean(),
    type: NotificationSettingTypeSchema,
    /** Why the setting cannot be changed; absent when available */
    unavailableReason: z.string().nullish(),
});
/**
 * Per-user notification setting with resolved enablement
 *
 * @openapiSchema NotificationSetting
 * @contractShape notification.setting
 * @contractRole canonical
 */
export const NotificationSettingSchema = NotificationSettingSchemaDefinition;
