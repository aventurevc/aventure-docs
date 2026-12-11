import { z } from "zod/v4";
declare const PageSavedListSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        createdAt: string;
        description?: string | null | undefined;
        entityCount: number;
        entityId: string[];
        id: number;
        newsCount?: number | undefined;
        newsId?: number[] | undefined;
        personCount: number;
        personId: string[];
        title: string;
        updatedAt: string;
    }, import("./list.ts").SavedListSchemaInput, z.core.$ZodTypeInternals<{
        createdAt: string;
        description?: string | null | undefined;
        entityCount: number;
        entityId: string[];
        id: number;
        newsCount?: number | undefined;
        newsId?: number[] | undefined;
        personCount: number;
        personId: string[];
        title: string;
        updatedAt: string;
    }, import("./list.ts").SavedListSchemaInput>>>>;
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
type PageSavedListDefinition = z.infer<typeof PageSavedListSchemaDefinition>;
export interface PageSavedListSchemaInput extends z.input<typeof PageSavedListSchemaDefinition> {
}
/**
 * @openapiSchema PageSavedList
 * @contractShape saved.page-list
 * @contractRole canonical
 * @ownerModule saved/page-list.ts
 */
export declare const PageSavedListSchema: z.ZodType<PageSavedListDefinition, PageSavedListSchemaInput>;
export type PageSavedList = z.infer<typeof PageSavedListSchema>;
export {};
