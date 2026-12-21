import { z } from "zod/v4";
declare const NotificationSettingMutationSchemaDefinition: z.ZodObject<{
    enabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    push: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type NotificationSettingMutationDefinition = z.infer<typeof NotificationSettingMutationSchemaDefinition>;
export interface NotificationSettingMutationSchemaInput extends z.input<typeof NotificationSettingMutationSchemaDefinition> {
}
/**
 * Notification setting mutation
 *
 * @openapiSchema NotificationSettingMutation
 * @contractShape notification.setting-mutation
 * @contractRole canonical
 */
export declare const NotificationSettingMutationSchema: z.ZodType<NotificationSettingMutationDefinition, NotificationSettingMutationSchemaInput>;
export type NotificationSettingMutation = z.infer<typeof NotificationSettingMutationSchema>;
export {};
