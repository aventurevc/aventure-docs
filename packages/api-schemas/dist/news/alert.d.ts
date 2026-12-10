import { z } from "zod/v4";
declare const NewsAlertSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    entityId: z.ZodUUID;
}, z.core.$strip>;
type NewsAlertDefinition = z.infer<typeof NewsAlertSchemaDefinition>;
export interface NewsAlertSchemaInput extends z.input<typeof NewsAlertSchemaDefinition> {
}
/**
 * A company the caller follows for in-app news alerts. Each public article newly linked to it arrives as a notification; webhook delivery is a separate news subscription.
 *
 * @openapiSchema NewsAlert
 * @contractShape news.alert
 * @contractRole canonical
 */
export declare const NewsAlertSchema: z.ZodType<NewsAlertDefinition, NewsAlertSchemaInput>;
export type NewsAlert = z.infer<typeof NewsAlertSchema>;
export {};
