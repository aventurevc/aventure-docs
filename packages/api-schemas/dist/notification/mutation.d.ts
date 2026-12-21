import { z } from "zod/v4";
declare const NotificationMutationSchemaDefinition: z.ZodObject<{
    archived: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    read: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type NotificationMutationDefinition = z.infer<typeof NotificationMutationSchemaDefinition>;
export interface NotificationMutationSchemaInput extends z.input<typeof NotificationMutationSchemaDefinition> {
}
/**
 * Notification mutation
 *
 * @openapiSchema NotificationMutation
 * @contractShape notification.mutation
 * @contractRole canonical
 */
export declare const NotificationMutationSchema: z.ZodType<NotificationMutationDefinition, NotificationMutationSchemaInput>;
export type NotificationMutation = z.infer<typeof NotificationMutationSchema>;
export {};
