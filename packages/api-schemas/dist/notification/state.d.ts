import { z } from "zod/v4";
/**
 * Archive state of listed notifications: current inbox, archived, or all
 *
 * @openapiSchema NotificationState
 * @contractShape notification.state
 * @contractRole canonical
 */
export declare const NotificationStateSchema: z.ZodEnum<{
    all: "all";
    archived: "archived";
    current: "current";
}>;
export type NotificationState = z.infer<typeof NotificationStateSchema>;
