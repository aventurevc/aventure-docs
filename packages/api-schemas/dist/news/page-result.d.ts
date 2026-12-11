import { z } from "zod/v4";
declare const PageResultNewsSchemaDefinition: z.ZodObject<{
    content: z.ZodArray<z.ZodObject<{
        author: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        category: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        excerpt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        externalNewsArticle: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        id: z.ZodInt;
        newsImageThumbnail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        newsUrlOriginal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publication: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        title: z.ZodString;
        titleMention: z.ZodOptional<z.ZodArray<z.ZodType<{
            end: number;
            entity?: {
                createdAt: string;
                entityId: string;
                href?: string | null | undefined;
                internal: boolean;
                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                mention?: string | null | undefined;
                slug?: string | null | undefined;
                typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                updatedAt: string;
            } | null | undefined;
            person?: {
                createdAt: string;
                href?: string | null | undefined;
                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                mention?: string | null | undefined;
                personId: string;
                slug?: string | null | undefined;
                updatedAt: string;
            } | null | undefined;
            start: number;
        }, import("./title-mention.ts").NewsTitleMentionSchemaInput, z.core.$ZodTypeInternals<{
            end: number;
            entity?: {
                createdAt: string;
                entityId: string;
                href?: string | null | undefined;
                internal: boolean;
                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                mention?: string | null | undefined;
                slug?: string | null | undefined;
                typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                updatedAt: string;
            } | null | undefined;
            person?: {
                createdAt: string;
                href?: string | null | undefined;
                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                mention?: string | null | undefined;
                personId: string;
                slug?: string | null | undefined;
                updatedAt: string;
            } | null | undefined;
            start: number;
        }, import("./title-mention.ts").NewsTitleMentionSchemaInput>>>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    }, z.core.$strip>>;
    number: z.ZodInt;
    size: z.ZodInt;
    totalElements: z.ZodNumber;
    totalPages: z.ZodInt;
}, z.core.$strip>;
type PageResultNewsDefinition = z.infer<typeof PageResultNewsSchemaDefinition>;
export interface PageResultNewsSchemaInput extends z.input<typeof PageResultNewsSchemaDefinition> {
}
/**
 * @openapiSchema PageResultNews
 * @contractShape news.page-result
 * @contractRole canonical
 */
export declare const PageResultNewsSchema: z.ZodType<PageResultNewsDefinition, PageResultNewsSchemaInput>;
export type PageResultNews = z.infer<typeof PageResultNewsSchema>;
export {};
