import { z } from "zod/v4";
declare const EntitySimilarityContextSchemaDefinition: z.ZodObject<{
    compositeScore: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    cosineScore: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    curatedAsOf: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    curatedRelationshipType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    curatedSource: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    derivedFromEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    matchedSectionWeight: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    origin: z.ZodEnum<{
        computed: "computed";
        curated: "curated";
        derived: "derived";
        precomputed: "precomputed";
        semantic: "semantic";
    }>;
    rank: z.ZodInt;
    sharedSectionCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type EntitySimilarityContextDefinition = z.infer<typeof EntitySimilarityContextSchemaDefinition>;
export interface EntitySimilarityContextSchemaInput extends z.input<typeof EntitySimilarityContextSchemaDefinition> {
}
/**
 * Per-row provenance for a similar-entity result
 *
 * @openapiSchema EntitySimilarityContext
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}/competitors
 * @endpoint GET /v1/entities/{entityId}/similar
 * @endpoint GET /v1/entities/{entityId}/similar/summary
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/natural/entities
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntitySimilarityResultSchema
 * @usedBySchema EntitySimilaritySummarySchema
 * @contractShape entity.similarity-context
 * @contractRole canonical
 */
export declare const EntitySimilarityContextSchema: z.ZodType<EntitySimilarityContextDefinition, EntitySimilarityContextSchemaInput>;
export type EntitySimilarityContext = z.infer<typeof EntitySimilarityContextSchema>;
export {};
//# sourceMappingURL=similarity-context.d.ts.map