// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NotificationSettingCategorySchemaKnownMembers = z.enum([
    "ACCOUNT",
    "RESEARCH",
    "NEWS",
    "LOOKUP",
    "SAVED_VIEW",
]);
/**
 * Settings section and inbox filter kind of a notification setting
 *
 * @openapiSchema NotificationSettingCategory
 * @contractShape notification.setting-category
 * @contractRole canonical
 */
export const NotificationSettingCategorySchema = Object.assign(z.union([NotificationSettingCategorySchemaKnownMembers, z.string()]), { enum: NotificationSettingCategorySchemaKnownMembers.enum });
