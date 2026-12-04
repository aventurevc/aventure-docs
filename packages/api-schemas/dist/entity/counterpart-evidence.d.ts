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
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @endpoint GET /v1/entities/{entityId}/relationships
 * @endpoint GET /v1/entities/relationships/{relationshipId}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityRelationshipSchema
 * @contractShape entity.counterpart-evidence
 * @contractRole canonical
 */
export declare const EntityCounterpartEvidenceSchema: z.ZodType<EntityCounterpartEvidenceDefinition, EntityCounterpartEvidenceSchemaInput>;
export type EntityCounterpartEvidence = z.infer<typeof EntityCounterpartEvidenceSchema>;
export {};
//# sourceMappingURL=counterpart-evidence.d.ts.map