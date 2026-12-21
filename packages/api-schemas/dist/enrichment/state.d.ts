import { z } from "zod/v4";
/**
 * OPEN when no active run or recent completion closes the record's request window; ACTIVE while a research run for the record is queued or running; RECENTLY_COMPLETED while a completed run's request window is still closed. Readers accept members they do not yet know
 *
 * @openapiSchema EnrichmentState
 * @contractShape enrichment.state
 * @contractRole canonical
 */
export declare const EnrichmentStateSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACTIVE: "ACTIVE";
    OPEN: "OPEN";
    RECENTLY_COMPLETED: "RECENTLY_COMPLETED";
}>, z.ZodString]> & {
    enum: {
        ACTIVE: "ACTIVE";
        OPEN: "OPEN";
        RECENTLY_COMPLETED: "RECENTLY_COMPLETED";
    };
};
export type EnrichmentState = z.infer<typeof EnrichmentStateSchema>;
