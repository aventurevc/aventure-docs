import { z } from "zod/v4";
/**
 * How a content card relates to an entity or person owner.
 *
 * @openapiSchema PublicationRelation
 * @contractShape publication.relation
 * @contractRole canonical
 */
export declare const PublicationRelationSchema: z.ZodEnum<{
    about: "about";
    by: "by";
}>;
export type PublicationRelation = z.infer<typeof PublicationRelationSchema>;
