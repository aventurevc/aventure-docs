import { z } from "zod/v4";
declare const PageBlogPostSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        author?: string | null | undefined;
        createdAt: string;
        externalId?: string | null | undefined;
        id: string;
        isCurrent: boolean;
        lastFetchedAt?: string | null | undefined;
        mentionedEntityId: string[];
        mentionedPersonId: string[];
        owner: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        publishedAt?: string | null | undefined;
        summary?: string | null | undefined;
        summaryGeneratedAt?: string | null | undefined;
        title?: string | null | undefined;
        topic?: string | null | undefined;
        type: "aventureBlog" | "employerBlog" | "linkedin" | "medium" | "other" | "personalBlog" | "substack" | "xTwitter";
        updatedAt: string;
        url: string;
    }, import("./post.ts").BlogPostSchemaInput, z.core.$ZodTypeInternals<{
        author?: string | null | undefined;
        createdAt: string;
        externalId?: string | null | undefined;
        id: string;
        isCurrent: boolean;
        lastFetchedAt?: string | null | undefined;
        mentionedEntityId: string[];
        mentionedPersonId: string[];
        owner: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        publishedAt?: string | null | undefined;
        summary?: string | null | undefined;
        summaryGeneratedAt?: string | null | undefined;
        title?: string | null | undefined;
        topic?: string | null | undefined;
        type: "aventureBlog" | "employerBlog" | "linkedin" | "medium" | "other" | "personalBlog" | "substack" | "xTwitter";
        updatedAt: string;
        url: string;
    }, import("./post.ts").BlogPostSchemaInput>>>>;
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
type PageBlogPostDefinition = z.infer<typeof PageBlogPostSchemaDefinition>;
export interface PageBlogPostSchemaInput extends z.input<typeof PageBlogPostSchemaDefinition> {
}
/**
 * @openapiSchema PageBlogPost
 * @contractShape blog.page-post
 * @contractRole canonical
 * @ownerModule blog/page-post.ts
 */
export declare const PageBlogPostSchema: z.ZodType<PageBlogPostDefinition, PageBlogPostSchemaInput>;
export type PageBlogPost = z.infer<typeof PageBlogPostSchema>;
export {};
