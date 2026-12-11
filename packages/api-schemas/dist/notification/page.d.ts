import { z } from "zod/v4";
declare const PageNotificationSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        archived: boolean;
        category: string;
        createdAt: string;
        description?: string | null | undefined;
        id: string;
        lookupJobId?: string | null | undefined;
        lookupQuery?: string | null | undefined;
        news?: {
            author?: string | null | undefined;
            category?: string | null | undefined;
            createdAt?: string | null | undefined;
            excerpt?: string | null | undefined;
            externalNewsArticle?: boolean | null | undefined;
            id: number;
            newsImageThumbnail?: string | null | undefined;
            newsUrlOriginal?: string | null | undefined;
            publication?: string | null | undefined;
            publishedAt?: string | null | undefined;
            slug?: string | null | undefined;
            title: string;
            titleMention?: {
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
            }[] | undefined;
            updatedAt?: string | null | undefined;
        } | null | undefined;
        read: boolean;
        runId?: string | null | undefined;
        runState?: string | null | undefined;
        savedView?: {
            id: number;
            path: string;
            title: string;
        } | null | undefined;
        setting?: string | undefined;
        subject?: {
            entityImage?: {
                hasOwnLogo?: boolean | null | undefined;
                isMonogram: boolean;
                logo?: string | null | undefined;
                logoSquare?: string | null | undefined;
                logoSquareHash?: string | null | undefined;
                logoSquareVariant?: {
                    contentType: string;
                    height: number;
                    path: string;
                    width: number;
                }[] | null | undefined;
                logoVariant?: {
                    contentType: string;
                    height: number;
                    path: string;
                    width: number;
                }[] | null | undefined;
            } | null | undefined;
            name: string;
            path: string;
            personImage?: {
                isMonogram: boolean;
                picture?: string | null | undefined;
                pictureVariant?: {
                    contentType: string;
                    height: number;
                    path: string;
                    width: number;
                }[] | null | undefined;
            } | null | undefined;
            record: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            };
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
        } | null | undefined;
        title: string;
        type: string;
        url?: string | null | undefined;
    }, import("./notification.ts").NotificationSchemaInput, z.core.$ZodTypeInternals<{
        archived: boolean;
        category: string;
        createdAt: string;
        description?: string | null | undefined;
        id: string;
        lookupJobId?: string | null | undefined;
        lookupQuery?: string | null | undefined;
        news?: {
            author?: string | null | undefined;
            category?: string | null | undefined;
            createdAt?: string | null | undefined;
            excerpt?: string | null | undefined;
            externalNewsArticle?: boolean | null | undefined;
            id: number;
            newsImageThumbnail?: string | null | undefined;
            newsUrlOriginal?: string | null | undefined;
            publication?: string | null | undefined;
            publishedAt?: string | null | undefined;
            slug?: string | null | undefined;
            title: string;
            titleMention?: {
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
            }[] | undefined;
            updatedAt?: string | null | undefined;
        } | null | undefined;
        read: boolean;
        runId?: string | null | undefined;
        runState?: string | null | undefined;
        savedView?: {
            id: number;
            path: string;
            title: string;
        } | null | undefined;
        setting?: string | undefined;
        subject?: {
            entityImage?: {
                hasOwnLogo?: boolean | null | undefined;
                isMonogram: boolean;
                logo?: string | null | undefined;
                logoSquare?: string | null | undefined;
                logoSquareHash?: string | null | undefined;
                logoSquareVariant?: {
                    contentType: string;
                    height: number;
                    path: string;
                    width: number;
                }[] | null | undefined;
                logoVariant?: {
                    contentType: string;
                    height: number;
                    path: string;
                    width: number;
                }[] | null | undefined;
            } | null | undefined;
            name: string;
            path: string;
            personImage?: {
                isMonogram: boolean;
                picture?: string | null | undefined;
                pictureVariant?: {
                    contentType: string;
                    height: number;
                    path: string;
                    width: number;
                }[] | null | undefined;
            } | null | undefined;
            record: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            };
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
        } | null | undefined;
        title: string;
        type: string;
        url?: string | null | undefined;
    }, import("./notification.ts").NotificationSchemaInput>>>>;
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
type PageNotificationDefinition = z.infer<typeof PageNotificationSchemaDefinition>;
export interface PageNotificationSchemaInput extends z.input<typeof PageNotificationSchemaDefinition> {
}
/**
 * @openapiSchema PageNotification
 * @contractShape notification.page
 * @contractRole canonical
 * @ownerModule notification/page.ts
 */
export declare const PageNotificationSchema: z.ZodType<PageNotificationDefinition, PageNotificationSchemaInput>;
export type PageNotification = z.infer<typeof PageNotificationSchema>;
export {};
