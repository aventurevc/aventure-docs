import { z } from "zod/v4";
declare const AlertEventSliceSchemaDefinition: z.ZodObject<{
    event: z.ZodArray<z.ZodType<{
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
    }, import("./event.ts").AlertEventSchemaInput>>>;
    hasMore: z.ZodBoolean;
    nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type AlertEventSliceDefinition = z.infer<typeof AlertEventSliceSchemaDefinition>;
export interface AlertEventSliceSchemaInput extends z.input<typeof AlertEventSliceSchemaDefinition> {
}
/**
 * Keyset-paginated slice of matched alert events (O(1) limit + 1 traversal without COUNT(*)).
 *
 * @openapiSchema AlertEventSlice
 * @contractShape alert.event-slice
 * @contractRole canonical
 */
export declare const AlertEventSliceSchema: z.ZodType<AlertEventSliceDefinition, AlertEventSliceSchemaInput>;
export type AlertEventSlice = z.infer<typeof AlertEventSliceSchema>;
export {};
