import { z } from "zod/v4";
declare const PageEntityTextSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        compliance?: {
            characterCount: number;
            meetsRequirements: boolean;
            violation: string[];
            wordCount: number;
        } | null | undefined;
        createdAt?: string | null | undefined;
        expandedText?: {
            compliance?: {
                characterCount: number;
                meetsRequirements: boolean;
                violation: string[];
                wordCount: number;
            } | null | undefined;
            createdAt?: string | null | undefined;
            expandedText?: /*elided*/ any | null | undefined;
            expandedTextId?: number | null | undefined;
            id: number;
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            language?: string | null | undefined;
            owner: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            };
            text: string;
            textName?: string | null | undefined;
            textType: string;
            updatedAt?: string | null | undefined;
        } | null | undefined;
        expandedTextId?: number | null | undefined;
        id: number;
        isCurrent?: boolean | null | undefined;
        isPrimary?: boolean | null | undefined;
        language?: string | null | undefined;
        owner: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        text: string;
        textName?: string | null | undefined;
        textType: string;
        updatedAt?: string | null | undefined;
    }, import("./text.ts").EntityTextSchemaInput, z.core.$ZodTypeInternals<{
        compliance?: {
            characterCount: number;
            meetsRequirements: boolean;
            violation: string[];
            wordCount: number;
        } | null | undefined;
        createdAt?: string | null | undefined;
        expandedText?: {
            compliance?: {
                characterCount: number;
                meetsRequirements: boolean;
                violation: string[];
                wordCount: number;
            } | null | undefined;
            createdAt?: string | null | undefined;
            expandedText?: any | null | undefined;
            expandedTextId?: number | null | undefined;
            id: number;
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            language?: string | null | undefined;
            owner: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            };
            text: string;
            textName?: string | null | undefined;
            textType: string;
            updatedAt?: string | null | undefined;
        } | null | undefined;
        expandedTextId?: number | null | undefined;
        id: number;
        isCurrent?: boolean | null | undefined;
        isPrimary?: boolean | null | undefined;
        language?: string | null | undefined;
        owner: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        text: string;
        textName?: string | null | undefined;
        textType: string;
        updatedAt?: string | null | undefined;
    }, import("./text.ts").EntityTextSchemaInput>>>>;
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
type PageEntityTextDefinition = z.infer<typeof PageEntityTextSchemaDefinition>;
export interface PageEntityTextSchemaInput extends z.input<typeof PageEntityTextSchemaDefinition> {
}
/**
 * @openapiSchema PageEntityText
 * @contractShape entity.page-text
 * @contractRole canonical
 * @ownerModule entity/page-text.ts
 */
export declare const PageEntityTextSchema: z.ZodType<PageEntityTextDefinition, PageEntityTextSchemaInput>;
export type PageEntityText = z.infer<typeof PageEntityTextSchema>;
export {};
