import { z } from "zod/v4";
declare const PagePublicationSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        canonicalUrl?: string | null | undefined;
        contentId: string;
        contentType: "blogPost" | "externalSocialPost" | "newsArticle" | "repository" | "repositoryOwner" | "researchPaper" | "webPage" | "webSite";
        createdAt?: string | null | undefined;
        publishedAt?: string | null | undefined;
        relation?: "about" | "by" | null | undefined;
        screenshotUrl?: string | null | undefined;
        screenshotVariant?: {
            contentType: string;
            height: number;
            path: string;
            width: number;
        }[] | null | undefined;
        sourceDomain?: string | null | undefined;
        sourceName?: string | null | undefined;
        summary?: string | null | undefined;
        title: string;
        topic?: string | null | undefined;
        updatedAt?: string | null | undefined;
        url?: string | null | undefined;
        year?: number | null | undefined;
    }, import("./publication.ts").PublicationSchemaInput, z.core.$ZodTypeInternals<{
        canonicalUrl?: string | null | undefined;
        contentId: string;
        contentType: "blogPost" | "externalSocialPost" | "newsArticle" | "repository" | "repositoryOwner" | "researchPaper" | "webPage" | "webSite";
        createdAt?: string | null | undefined;
        publishedAt?: string | null | undefined;
        relation?: "about" | "by" | null | undefined;
        screenshotUrl?: string | null | undefined;
        screenshotVariant?: {
            contentType: string;
            height: number;
            path: string;
            width: number;
        }[] | null | undefined;
        sourceDomain?: string | null | undefined;
        sourceName?: string | null | undefined;
        summary?: string | null | undefined;
        title: string;
        topic?: string | null | undefined;
        updatedAt?: string | null | undefined;
        url?: string | null | undefined;
        year?: number | null | undefined;
    }, import("./publication.ts").PublicationSchemaInput>>>>;
    empty: z.ZodOptional<z.ZodBoolean>;
    first: z.ZodOptional<z.ZodBoolean>;
    last: z.ZodOptional<z.ZodBoolean>;
    number: z.ZodOptional<z.ZodInt>;
    numberOfElements: z.ZodOptional<z.ZodInt>;
    pageable: z.ZodOptional<z.ZodObject<{
        offset: z.ZodOptional<z.ZodNumber>;
        paged: z.ZodOptional<z.ZodBoolean>;
        pageNumber: z.ZodOptional<z.ZodInt>;
        pageSize: z.ZodOptional<z.ZodInt>;
        sort: z.ZodOptional<z.ZodObject<{
            empty: z.ZodOptional<z.ZodBoolean>;
            sorted: z.ZodOptional<z.ZodBoolean>;
            unsorted: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        unpaged: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    size: z.ZodOptional<z.ZodInt>;
    sort: z.ZodOptional<z.ZodObject<{
        empty: z.ZodOptional<z.ZodBoolean>;
        sorted: z.ZodOptional<z.ZodBoolean>;
        unsorted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    totalElements: z.ZodOptional<z.ZodNumber>;
    totalPages: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
type PagePublicationDefinition = z.infer<typeof PagePublicationSchemaDefinition>;
export interface PagePublicationSchemaInput extends z.input<typeof PagePublicationSchemaDefinition> {
}
/**
 * @openapiSchema PagePublication
 * @contractShape publication.page
 * @contractRole canonical
 * @ownerModule publication/page.ts
 */
export declare const PagePublicationSchema: z.ZodType<PagePublicationDefinition, PagePublicationSchemaInput>;
export type PagePublication = z.infer<typeof PagePublicationSchema>;
export {};
