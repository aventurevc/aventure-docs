import { z } from "zod/v4";
/**
 * Settings section and inbox filter kind of a notification setting
 *
 * @openapiSchema NotificationSettingCategory
 * @contractShape notification.setting-category
 * @contractRole canonical
 */
export declare const NotificationSettingCategorySchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type NotificationSettingCategory = z.infer<typeof NotificationSettingCategorySchema>;
