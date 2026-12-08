import { z } from "zod/v4";
/**
 * Public source family for canonical content cards.
 *
 * @openapiSchema PublicationType
 * @contractShape publication.type
 * @contractRole canonical
 */
export declare const PublicationTypeSchema: z.ZodEnum<{
    blogPost: "blogPost";
    externalSocialPost: "externalSocialPost";
    newsArticle: "newsArticle";
    repository: "repository";
    repositoryOwner: "repositoryOwner";
    researchPaper: "researchPaper";
    webPage: "webPage";
    webSite: "webSite";
}>;
export type PublicationType = z.infer<typeof PublicationTypeSchema>;
