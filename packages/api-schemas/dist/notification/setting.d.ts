import { z } from "zod/v4";
declare const NotificationSettingSchemaDefinition: z.ZodObject<{
    available: z.ZodBoolean;
    category: z.ZodUnion<readonly [z.ZodEnum<{
        ACCOUNT: "ACCOUNT";
        LOOKUP: "LOOKUP";
        NEWS: "NEWS";
        RESEARCH: "RESEARCH";
        SAVED_VIEW: "SAVED_VIEW";
    }>, z.ZodString]> & {
        enum: {
            ACCOUNT: "ACCOUNT";
            LOOKUP: "LOOKUP";
            NEWS: "NEWS";
            RESEARCH: "RESEARCH";
            SAVED_VIEW: "SAVED_VIEW";
        };
    };
    enabled: z.ZodBoolean;
    label: z.ZodString;
    push: z.ZodBoolean;
    type: z.ZodUnion<readonly [z.ZodEnum<{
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
    unavailableReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type NotificationSettingDefinition = z.infer<typeof NotificationSettingSchemaDefinition>;
export interface NotificationSettingSchemaInput extends z.input<typeof NotificationSettingSchemaDefinition> {
}
/**
 * Per-user notification setting with resolved enablement
 *
 * @openapiSchema NotificationSetting
 * @contractShape notification.setting
 * @contractRole canonical
 */
export declare const NotificationSettingSchema: z.ZodType<NotificationSettingDefinition, NotificationSettingSchemaInput>;
export type NotificationSetting = z.infer<typeof NotificationSettingSchema>;
export {};
