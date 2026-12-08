import { z } from "zod/v4";
/**
 * @openapiSchema PageableObject
 * @contractShape pageable.object
 * @contractRole canonical
 * @ownerModule pageable/object.ts
 */
export declare const PageableObjectSchema: z.ZodObject<{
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
}, z.core.$strip>;
export interface PageableObjectSchemaInput extends z.input<typeof PageableObjectSchema> {
}
export type PageableObject = z.infer<typeof PageableObjectSchema>;
