import { z } from "zod/v4";
declare const PublicationFilterSchemaDefinition: z.ZodObject<{
    contentType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        blogPost: "blogPost";
        externalSocialPost: "externalSocialPost";
        newsArticle: "newsArticle";
        repository: "repository";
        repositoryOwner: "repositoryOwner";
        researchPaper: "researchPaper";
        webPage: "webPage";
        webSite: "webSite";
    }>>>;
    relation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        about: "about";
        by: "by";
    }>>>;
    topic: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    year: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type PublicationFilterDefinition = z.infer<typeof PublicationFilterSchemaDefinition>;
export interface PublicationFilterSchemaInput extends z.input<typeof PublicationFilterSchemaDefinition> {
}
/**
 * Canonical filters for public content cards.
 *
 * @openapiSchema PublicationFilter
 * @contractShape publication.filter
 * @contractRole canonical
 */
export declare const PublicationFilterSchema: z.ZodType<PublicationFilterDefinition, PublicationFilterSchemaInput>;
export type PublicationFilter = z.infer<typeof PublicationFilterSchema>;
export {};
