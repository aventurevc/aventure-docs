import { z } from "zod/v4";
/**
 * Kind of event reported by an inbox notification
 *
 * @openapiSchema NotificationType
 * @contractShape notification.type
 * @contractRole canonical
 */
export declare const NotificationTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    LOGIN_EVERY: "LOGIN_EVERY";
    LOOKUP_FINISHED: "LOOKUP_FINISHED";
    NEWS_MENTION: "NEWS_MENTION";
    RESEARCH_UPDATE_FINISHED: "RESEARCH_UPDATE_FINISHED";
    SAVED_VIEW_CHANGE: "SAVED_VIEW_CHANGE";
}>, z.ZodString]> & {
    enum: {
        LOGIN_EVERY: "LOGIN_EVERY";
        LOOKUP_FINISHED: "LOOKUP_FINISHED";
        NEWS_MENTION: "NEWS_MENTION";
        RESEARCH_UPDATE_FINISHED: "RESEARCH_UPDATE_FINISHED";
        SAVED_VIEW_CHANGE: "SAVED_VIEW_CHANGE";
    };
};
export type NotificationType = z.infer<typeof NotificationTypeSchema>;
