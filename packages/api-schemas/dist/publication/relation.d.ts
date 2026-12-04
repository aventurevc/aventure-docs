import { z } from "zod/v4";
/**
 * How a content card relates to an entity or person owner.
 *
 * @openapiSchema PublicationRelation
 * @endpoint GET /v1/content
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/content/search
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema PublicationSchema
 * @contractShape publication.relation
 * @contractRole canonical
 */
export declare const PublicationRelationSchema: z.ZodEnum<{
    about: "about";
    by: "by";
}>;
export type PublicationRelation = z.infer<typeof PublicationRelationSchema>;
//# sourceMappingURL=relation.d.ts.map