import { z } from "zod/v4";
declare const PageUniqueIdSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        createdAt: string;
        effectiveFrom?: string | null | undefined;
        effectiveTo?: string | null | undefined;
        id: number;
        identifier: string;
        idType: string;
        listingStanding?: string | null | undefined;
        owner: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        shareClass?: string | null | undefined;
        source?: string | null | undefined;
        standingAsOf?: string | null | undefined;
        updatedAt: string;
        venue?: string | null | undefined;
    }, import("./id.ts").UniqueIdSchemaInput, z.core.$ZodTypeInternals<{
        createdAt: string;
        effectiveFrom?: string | null | undefined;
        effectiveTo?: string | null | undefined;
        id: number;
        identifier: string;
        idType: string;
        listingStanding?: string | null | undefined;
        owner: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        shareClass?: string | null | undefined;
        source?: string | null | undefined;
        standingAsOf?: string | null | undefined;
        updatedAt: string;
        venue?: string | null | undefined;
    }, import("./id.ts").UniqueIdSchemaInput>>>>;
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
type PageUniqueIdDefinition = z.infer<typeof PageUniqueIdSchemaDefinition>;
export interface PageUniqueIdSchemaInput extends z.input<typeof PageUniqueIdSchemaDefinition> {
}
/**
 * @openapiSchema PageUniqueId
 * @contractShape unique.page-id
 * @contractRole canonical
 * @ownerModule unique/page-id.ts
 */
export declare const PageUniqueIdSchema: z.ZodType<PageUniqueIdDefinition, PageUniqueIdSchemaInput>;
export type PageUniqueId = z.infer<typeof PageUniqueIdSchema>;
export {};
