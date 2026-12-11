import { z } from "zod/v4";
declare const PageGithubRepoSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        createdAt?: string | null | undefined;
        description?: string | null | undefined;
        forkCount: number;
        githubId: number;
        homepageUrl?: string | null | undefined;
        id: number;
        isArchived: boolean;
        isFork: boolean;
        language?: string | null | undefined;
        license?: string | null | undefined;
        name: string;
        ownerLogin: string;
        repoCreatedAt?: string | null | undefined;
        repoPushedAt?: string | null | undefined;
        stargazerCount: number;
        topic: string[];
        updatedAt?: string | null | undefined;
        url: string;
    }, import("./repo.ts").GithubRepoSchemaInput, z.core.$ZodTypeInternals<{
        createdAt?: string | null | undefined;
        description?: string | null | undefined;
        forkCount: number;
        githubId: number;
        homepageUrl?: string | null | undefined;
        id: number;
        isArchived: boolean;
        isFork: boolean;
        language?: string | null | undefined;
        license?: string | null | undefined;
        name: string;
        ownerLogin: string;
        repoCreatedAt?: string | null | undefined;
        repoPushedAt?: string | null | undefined;
        stargazerCount: number;
        topic: string[];
        updatedAt?: string | null | undefined;
        url: string;
    }, import("./repo.ts").GithubRepoSchemaInput>>>>;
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
type PageGithubRepoDefinition = z.infer<typeof PageGithubRepoSchemaDefinition>;
export interface PageGithubRepoSchemaInput extends z.input<typeof PageGithubRepoSchemaDefinition> {
}
/**
 * @openapiSchema PageGithubRepo
 * @contractShape github.page-repo
 * @contractRole canonical
 * @ownerModule github/page-repo.ts
 */
export declare const PageGithubRepoSchema: z.ZodType<PageGithubRepoDefinition, PageGithubRepoSchemaInput>;
export type PageGithubRepo = z.infer<typeof PageGithubRepoSchema>;
export {};
