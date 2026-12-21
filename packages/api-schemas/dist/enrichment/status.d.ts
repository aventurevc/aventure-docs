import { z } from "zod/v4";
declare const EnrichmentStatusSchemaDefinition: z.ZodObject<{
    message: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resetAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    state: z.ZodUnion<readonly [z.ZodEnum<{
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
}, z.core.$strip>;
type EnrichmentStatusDefinition = z.infer<typeof EnrichmentStatusSchemaDefinition>;
export interface EnrichmentStatusSchemaInput extends z.input<typeof EnrichmentStatusSchemaDefinition> {
}
/**
 * The record's research request-window status; billing eligibility is checked separately
 *
 * @openapiSchema EnrichmentStatus
 * @contractShape enrichment.status
 * @contractRole canonical
 */
export declare const EnrichmentStatusSchema: z.ZodType<EnrichmentStatusDefinition, EnrichmentStatusSchemaInput>;
export type EnrichmentStatus = z.infer<typeof EnrichmentStatusSchema>;
export {};
