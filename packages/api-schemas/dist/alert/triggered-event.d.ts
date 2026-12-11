import { z } from "zod/v4";
declare const AlertTriggeredEventSchemaDefinition: z.ZodObject<{
    cursor: z.ZodString;
    data: z.ZodType<{
        alertId: string;
        createdAt: string;
        detail: {
            entityName?: string | null | undefined;
            entitySlug?: string | null | undefined;
            headline?: string | null | undefined;
            sourceTable?: string | null | undefined;
            summary?: string | null | undefined;
            url?: string | null | undefined;
        };
        entityId?: string | null | undefined;
        id: string;
        matchReason: {
            matchKind: string;
            relationshipType?: string | null | undefined;
            seedEntityId?: string | null | undefined;
            similarityScore?: number | null | undefined;
        };
        newsId?: number | null | undefined;
        readAt?: string | null | undefined;
        signal: string;
    }, import("./event.ts").AlertEventSchemaInput, z.core.$ZodTypeInternals<{
        alertId: string;
        createdAt: string;
        detail: {
            entityName?: string | null | undefined;
            entitySlug?: string | null | undefined;
            headline?: string | null | undefined;
            sourceTable?: string | null | undefined;
            summary?: string | null | undefined;
            url?: string | null | undefined;
        };
        entityId?: string | null | undefined;
        id: string;
        matchReason: {
            matchKind: string;
            relationshipType?: string | null | undefined;
            seedEntityId?: string | null | undefined;
            similarityScore?: number | null | undefined;
        };
        newsId?: number | null | undefined;
        readAt?: string | null | undefined;
        signal: string;
    }, import("./event.ts").AlertEventSchemaInput>>;
    eventId: z.ZodString;
    name: z.ZodEnum<{
        "alert.triggered": "alert.triggered";
    }>;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>;
type AlertTriggeredEventDefinition = z.infer<typeof AlertTriggeredEventSchemaDefinition>;
export interface AlertTriggeredEventSchemaInput extends z.input<typeof AlertTriggeredEventSchemaDefinition> {
}
/**
 * Signed Standard Webhooks POST body delivered when a unified alert rule matches a change.
 *
 * @openapiSchema AlertTriggeredEvent
 * @contractShape alert.triggered-event
 * @contractRole canonical
 */
export declare const AlertTriggeredEventSchema: z.ZodType<AlertTriggeredEventDefinition, AlertTriggeredEventSchemaInput>;
export type AlertTriggeredEvent = z.infer<typeof AlertTriggeredEventSchema>;
export {};
