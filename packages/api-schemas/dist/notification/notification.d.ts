import { z } from "zod/v4";
declare const NotificationSchemaDefinition: z.ZodObject<{
    archived: z.ZodBoolean;
    category: z.ZodUnion<readonly [z.ZodEnum<{
        ACCOUNT: "ACCOUNT";
        LOOKUP: "LOOKUP";
        NEWS: "NEWS";
        RESEARCH: "RESEARCH";
        SAVED_VIEW: "SAVED_VIEW";
    }>, z.ZodString]> & {
        enum: {
            ACCOUNT: "ACCOUNT";
            LOOKUP: "LOOKUP";
            NEWS: "NEWS";
            RESEARCH: "RESEARCH";
            SAVED_VIEW: "SAVED_VIEW";
        };
    };
    createdAt: z.ZodISODateTime;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    lookupJobId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    lookupQuery: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    news: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
        }, import("../news/title-mention.ts").NewsTitleMentionSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("../news/title-mention.ts").NewsTitleMentionSchemaInput>>>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    }, z.core.$strip>>>;
    read: z.ZodBoolean;
    runId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    runState: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        FAILED: "FAILED";
        FINISHED: "FINISHED";
        QUEUED: "QUEUED";
        RUNNING: "RUNNING";
        STOPPED: "STOPPED";
    }>, z.ZodString]> & {
        enum: {
            FAILED: "FAILED";
            FINISHED: "FINISHED";
            QUEUED: "QUEUED";
            RUNNING: "RUNNING";
            STOPPED: "STOPPED";
        };
    }>>;
    savedView: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodInt;
        path: z.ZodString;
        title: z.ZodString;
    }, z.core.$strip>>>;
    setting: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        LOGIN_EVERY: "LOGIN_EVERY";
        LOGIN_NEW_DEVICE: "LOGIN_NEW_DEVICE";
        LOOKUP_FINISHED: "LOOKUP_FINISHED";
        NEWS_ALERT: "NEWS_ALERT";
        NEWS_MENTION: "NEWS_MENTION";
        RESEARCH_NEW_COMPANY: "RESEARCH_NEW_COMPANY";
        RESEARCH_NEW_FUND: "RESEARCH_NEW_FUND";
        RESEARCH_UPDATE_FINISHED: "RESEARCH_UPDATE_FINISHED";
        SAVED_VIEW_CHANGE: "SAVED_VIEW_CHANGE";
    }>, z.ZodString]> & {
        enum: {
            LOGIN_EVERY: "LOGIN_EVERY";
            LOGIN_NEW_DEVICE: "LOGIN_NEW_DEVICE";
            LOOKUP_FINISHED: "LOOKUP_FINISHED";
            NEWS_ALERT: "NEWS_ALERT";
            NEWS_MENTION: "NEWS_MENTION";
            RESEARCH_NEW_COMPANY: "RESEARCH_NEW_COMPANY";
            RESEARCH_NEW_FUND: "RESEARCH_NEW_FUND";
            RESEARCH_UPDATE_FINISHED: "RESEARCH_UPDATE_FINISHED";
            SAVED_VIEW_CHANGE: "SAVED_VIEW_CHANGE";
        };
    }>;
    subject: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        entityImage: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            hasOwnLogo: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isMonogram: z.ZodBoolean;
            logo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquare: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquareHash: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquareVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
            logoVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
        }, z.core.$strip>>>;
        name: z.ZodString;
        path: z.ZodString;
        personImage: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            isMonogram: z.ZodBoolean;
            picture: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            pictureVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
        }, z.core.$strip>>>;
        record: z.ZodObject<{
            entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.core.$strip>;
        typeRecord: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            "Business Line": "Business Line";
            Company: "Company";
            Fund: "Fund";
            Government: "Government";
            "Investment Firm": "Investment Firm";
            Nonprofit: "Nonprofit";
            Organization: "Organization";
            Product: "Product";
            Service: "Service";
        }>>>;
    }, z.core.$strip>>>;
    title: z.ZodString;
    type: z.ZodUnion<readonly [z.ZodEnum<{
        LOGIN_EVERY: "LOGIN_EVERY";
        LOOKUP_FINISHED: "LOOKUP_FINISHED";
        NEWS_MENTION: "NEWS_MENTION";
        RESEARCH_UPDATE_FINISHED: "RESEARCH_UPDATE_FINISHED";
        SAVED_VIEW_CHANGE: "SAVED_VIEW_CHANGE";
    }>, z.ZodString]> & {
        enum: {
            LOGIN_EVERY: "LOGIN_EVERY";
            LOOKUP_FINISHED: "LOOKUP_FINISHED";
            NEWS_MENTION: "NEWS_MENTION";
            RESEARCH_UPDATE_FINISHED: "RESEARCH_UPDATE_FINISHED";
            SAVED_VIEW_CHANGE: "SAVED_VIEW_CHANGE";
        };
    };
    url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type NotificationDefinition = z.infer<typeof NotificationSchemaDefinition>;
export interface NotificationSchemaInput extends z.input<typeof NotificationSchemaDefinition> {
}
/**
 * In-app notification in the signed-in user's inbox
 *
 * @openapiSchema Notification
 * @contractShape notification.notification
 * @contractRole canonical
 */
export declare const NotificationSchema: z.ZodType<NotificationDefinition, NotificationSchemaInput>;
export type Notification = z.infer<typeof NotificationSchema>;
export {};
