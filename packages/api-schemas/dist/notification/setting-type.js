// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NotificationSettingTypeSchemaKnownMembers = z.enum([
    "LOGIN_EVERY",
    "LOGIN_NEW_DEVICE",
    "RESEARCH_UPDATE_FINISHED",
    "RESEARCH_NEW_COMPANY",
    "RESEARCH_NEW_FUND",
    "LOOKUP_FINISHED",
    "NEWS_MENTION",
    "NEWS_ALERT",
    "SAVED_VIEW_CHANGE",
]);
/**
 * Notification setting whose default enablement may be overridden per user.
 *
 * @openapiSchema NotificationSettingType
 * @contractShape notification.setting-type
 * @contractRole canonical
 */
export const NotificationSettingTypeSchema = Object.assign(z.union([NotificationSettingTypeSchemaKnownMembers, z.string()]), { enum: NotificationSettingTypeSchemaKnownMembers.enum });
