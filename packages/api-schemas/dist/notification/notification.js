// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { NewsSchema } from "../news/news.js";
import { NotificationRunStateSchema } from "./run-state.js";
import { NotificationSavedViewSchema } from "./saved-view.js";
import { NotificationSettingCategorySchema } from "./setting-category.js";
import { NotificationSettingTypeSchema } from "./setting-type.js";
import { NotificationSubjectSchema } from "./subject.js";
import { NotificationTypeSchema } from "./type.js";
const NotificationSchemaDefinition = z.object({
    /** Whether the owner archived the notification out of the current inbox */
    archived: z.boolean(),
    /** Inbox filter kind of the producing setting */
    category: NotificationSettingCategorySchema,
    /** Server admission time of the observed event */
    createdAt: z.iso.datetime({ offset: true }),
    /** Notification detail text */
    description: z.string().nullish(),
    /** Notification id */
    id: z.uuid(),
    /** Lookup job reported by this notification; only the requester can read GET /v1/lookup/jobs/{jobId}. */
    lookupJobId: z.uuid().nullish(),
    /** What the reported lookup looked up, as one short line of at most 60 characters: the subject's name, the site and path of its URL, the one name it was given, or the article's headline from its URL; absent when the notification reports no lookup or nothing names it. */
    lookupQuery: z.string().nullish(),
    /** News article this notification reports, as the public news feed returns it; absent for other notifications and for articles no longer public */
    news: NewsSchema.nullish(),
    /** Whether the owner has marked the notification read */
    read: z.boolean(),
    /** Research run this notification reports, present only when you may read it with getResearchRun */
    runId: z.uuid().nullish(),
    /** State of the reported harness run as it reads now; absent when the notification reports no run */
    runState: NotificationRunStateSchema.nullish(),
    /** Saved view this notification reports, as it reads now; absent for other notifications and when the saved view no longer exists */
    savedView: NotificationSavedViewSchema.nullish(),
    /** Notification setting that produced this notification; absent from older servers. The event type remains available independently. */
    setting: NotificationSettingTypeSchema.optional(),
    /** Research record this notification is about, as it reads now; absent for account notices and for records no longer publicly visible */
    subject: NotificationSubjectSchema.nullish(),
    /** Notification title */
    title: z.string(),
    /** Kind of event reported by this notification, independent of delivery preference */
    type: NotificationTypeSchema,
    /** Same-origin path the notification links to */
    url: z.string().nullish(),
});
/**
 * In-app notification in the signed-in user's inbox
 *
 * @openapiSchema Notification
 * @contractShape notification.notification
 * @contractRole canonical
 */
export const NotificationSchema = NotificationSchemaDefinition;
