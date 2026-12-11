import { z } from "zod/v4";
/**
 * Notification setting whose default enablement may be overridden per user.
 *
 * @openapiSchema NotificationSettingType
 * @contractShape notification.setting-type
 * @contractRole canonical
 */
export declare const NotificationSettingTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    LOGIN_EVERY: "LOGIN_EVERY";
    LOGIN_NEW_DEVICE: "LOGIN_NEW_DEVICE";
    LOOKUP_FINISHED: "LOOKUP_FINISHED";
    NEWS_ALERT: "NEWS_ALERT";
    NEWS_MENTION: "NEWS_MENTION";
    RESEARCH_NEW_COMPANY: "RESEARCH_NEW_COMPANY";
    RESEARCH_NEW_FUND: "RESEARCH_NEW_FUND";
    RESEARCH_UPDATE_FINISHED: "RESEARCH_UPDATE_FINISHED";
    SAVED_VIEW_CHANGE: "SAVED_VIEW_CHANGE";
}>, z.ZodString]> & {
    enum: {
        LOGIN_EVERY: "LOGIN_EVERY";
        LOGIN_NEW_DEVICE: "LOGIN_NEW_DEVICE";
        LOOKUP_FINISHED: "LOOKUP_FINISHED";
        NEWS_ALERT: "NEWS_ALERT";
        NEWS_MENTION: "NEWS_MENTION";
        RESEARCH_NEW_COMPANY: "RESEARCH_NEW_COMPANY";
        RESEARCH_NEW_FUND: "RESEARCH_NEW_FUND";
        RESEARCH_UPDATE_FINISHED: "RESEARCH_UPDATE_FINISHED";
        SAVED_VIEW_CHANGE: "SAVED_VIEW_CHANGE";
    };
};
export type NotificationSettingType = z.infer<typeof NotificationSettingTypeSchema>;
