import { z } from "zod/v4";
declare const AlertEventSchemaDefinition: z.ZodObject<{
    alertId: z.ZodUUID;
    createdAt: z.ZodISODateTime;
    detail: z.ZodType<{
        entityName?: string | null | undefined;
        entitySlug?: string | null | undefined;
        headline?: string | null | undefined;
        sourceTable?: string | null | undefined;
        summary?: string | null | undefined;
        url?: string | null | undefined;
    }, import("./event-detail.ts").AlertEventDetailSchemaInput, z.core.$ZodTypeInternals<{
        entityName?: string | null | undefined;
        entitySlug?: string | null | undefined;
        headline?: string | null | undefined;
        sourceTable?: string | null | undefined;
        summary?: string | null | undefined;
        url?: string | null | undefined;
    }, import("./event-detail.ts").AlertEventDetailSchemaInput>>;
    entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    id: z.ZodUUID;
    matchReason: z.ZodType<{
        matchKind: string;
        relationshipType?: string | null | undefined;
        seedEntityId?: string | null | undefined;
        similarityScore?: number | null | undefined;
    }, import("./match-reason.ts").AlertMatchReasonSchemaInput, z.core.$ZodTypeInternals<{
        matchKind: string;
        relationshipType?: string | null | undefined;
        seedEntityId?: string | null | undefined;
        similarityScore?: number | null | undefined;
    }, import("./match-reason.ts").AlertMatchReasonSchemaInput>>;
    newsId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    readAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    signal: z.ZodUnion<readonly [z.ZodEnum<{
        ACQUISITION: "ACQUISITION";
        FUNDRAISE: "FUNDRAISE";
        NEWS: "NEWS";
        PROFILE_CHANGE: "PROFILE_CHANGE";
        SAVED_VIEW_MATCH: "SAVED_VIEW_MATCH";
        SOCIAL: "SOCIAL";
    }>, z.ZodString]> & {
        enum: {
            ACQUISITION: "ACQUISITION";
            FUNDRAISE: "FUNDRAISE";
            NEWS: "NEWS";
            PROFILE_CHANGE: "PROFILE_CHANGE";
            SAVED_VIEW_MATCH: "SAVED_VIEW_MATCH";
            SOCIAL: "SOCIAL";
        };
    };
}, z.core.$strip>;
type AlertEventDefinition = z.infer<typeof AlertEventSchemaDefinition>;
export interface AlertEventSchemaInput extends z.input<typeof AlertEventSchemaDefinition> {
}
/**
 * One matched alert event with typed match provenance and summary detail.
 *
 * @openapiSchema AlertEvent
 * @contractShape alert.event
 * @contractRole canonical
 */
export declare const AlertEventSchema: z.ZodType<AlertEventDefinition, AlertEventSchemaInput>;
export type AlertEvent = z.infer<typeof AlertEventSchema>;
export {};
