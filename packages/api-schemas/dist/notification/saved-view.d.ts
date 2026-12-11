import { z } from "zod/v4";
/**
 * Saved view a notification reports: its id, title, and directory path
 *
 * @openapiSchema NotificationSavedView
 * @contractShape notification.saved-view
 * @contractRole canonical
 */
export declare const NotificationSavedViewSchema: z.ZodObject<{
    id: z.ZodInt;
    path: z.ZodString;
    title: z.ZodString;
}, z.core.$strip>;
export interface NotificationSavedViewSchemaInput extends z.input<typeof NotificationSavedViewSchema> {
}
export type NotificationSavedView = z.infer<typeof NotificationSavedViewSchema>;
