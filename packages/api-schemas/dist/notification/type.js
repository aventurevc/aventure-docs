// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NotificationTypeSchemaKnownMembers = z.enum([
    "LOGIN_EVERY",
    "RESEARCH_UPDATE_FINISHED",
    "NEWS_MENTION",
    "LOOKUP_FINISHED",
    "SAVED_VIEW_CHANGE",
]);
/**
 * Kind of event reported by an inbox notification
 *
 * @openapiSchema NotificationType
 * @contractShape notification.type
 * @contractRole canonical
 */
export const NotificationTypeSchema = Object.assign(z.union([NotificationTypeSchemaKnownMembers, z.string()]), { enum: NotificationTypeSchemaKnownMembers.enum });
