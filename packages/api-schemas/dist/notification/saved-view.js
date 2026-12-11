// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Saved view a notification reports: its id, title, and directory path
 *
 * @openapiSchema NotificationSavedView
 * @contractShape notification.saved-view
 * @contractRole canonical
 */
export const NotificationSavedViewSchema = z.object({
    /** Saved view id; GET /v1/app/saved-views/{savedViewId} returns it */
    id: z.int(),
    /** Same-origin directory path opening this saved view, such as /companies?savedViewId=42 or /people?savedViewId=42 */
    path: z.string(),
    /** Saved view title as it reads now */
    title: z.string(),
});
