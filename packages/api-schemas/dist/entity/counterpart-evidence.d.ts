import { z } from "zod/v4";
declare const EntityCounterpartEvidenceSchemaDefinition: z.ZodObject<{
    asOf: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    detail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodInt;
    isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    offeringId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    publicSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        recordedAt: z.ZodISODateTime;
        sourceDetail: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type EntityCounterpartEvidenceDefinition = z.infer<typeof EntityCounterpartEvidenceSchemaDefinition>;
export interface EntityCounterpartEvidenceSchemaInput extends z.input<typeof EntityCounterpartEvidenceSchemaDefinition> {
}
/**
 * Single relationship edge contributing to a counterpart group, preserving optional offering attribution, detail note, effective date, and public source.
 *
 * @openapiSchema EntityCounterpartEvidence
 * @contractShape entity.counterpart-evidence
 * @contractRole canonical
 */
export declare const EntityCounterpartEvidenceSchema: z.ZodType<EntityCounterpartEvidenceDefinition, EntityCounterpartEvidenceSchemaInput>;
export type EntityCounterpartEvidence = z.infer<typeof EntityCounterpartEvidenceSchema>;
export {};
