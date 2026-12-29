import { z } from "zod/v4";
export declare const DIRECTORY_RENDER_PURPOSE_HEADER: "X-Aventure-Directory-Render";
export declare const DIRECTORY_RENDER_SUBJECT_HEADER: "X-Aventure-Directory-Render-Subject";
/**
 * Supported signed-out front-end directory render kinds.
 *
 * @shared primitive:multi signed-out page render allow-list; not direct because it governs header-scoped render requests across multiple endpoints
 * @usedByEndpoint none:external-root
 * @contractShape http.directory-render-purpose
 * @contractRole canonical
 * @ownerModule http/directory-render.ts
 */
export declare const DirectoryRenderPurposeSchema: z.ZodEnum<{
    "article-rail": "article-rail";
    "entity-card-rail": "entity-card-rail";
    "news-sitemap": "news-sitemap";
    "people-sitemap": "people-sitemap";
    "published-companies": "published-companies";
    "published-investors": "published-investors";
    "published-people": "published-people";
    "tag-existence": "tag-existence";
}>;
export type DirectoryRenderPurpose = z.infer<typeof DirectoryRenderPurposeSchema>;
/**
 * Allowed query parameter values for a signed-out directory render variant.
 *
 * @shared primitive:multi signed-out page render allow-list; not direct because it governs header-scoped render requests across multiple endpoints
 * @usedBySchema DirectoryRenderVariantSchema
 * @contractShape http.directory-render-allowed-value
 * @contractRole canonical
 * @ownerModule http/directory-render.ts
 */
export declare const DirectoryRenderAllowedValueSchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodArray<z.ZodString>>;
    includePrivate: z.ZodOptional<z.ZodArray<z.ZodString>>;
    cardResearch: z.ZodOptional<z.ZodArray<z.ZodString>>;
    includeTotal: z.ZodOptional<z.ZodArray<z.ZodString>>;
    mode: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strict>;
export type DirectoryRenderAllowedValue = z.infer<typeof DirectoryRenderAllowedValueSchema>;
/**
 * Parameter allow-list for one variant of a signed-out directory render kind.
 *
 * @shared primitive:multi signed-out page render allow-list; not direct because it governs header-scoped render requests across multiple endpoints
 * @usedBySchema DirectoryRenderRuleSchema
 * @contractShape http.directory-render-variant
 * @contractRole canonical
 * @ownerModule http/directory-render.ts
 */
export declare const DirectoryRenderVariantSchema: z.ZodObject<{
    name: z.ZodString;
    allowedParameter: z.ZodArray<z.ZodString>;
    requiredParameter: z.ZodArray<z.ZodString>;
    repeatableParameter: z.ZodArray<z.ZodString>;
    exactOneOfParameter: z.ZodArray<z.ZodString>;
    allowedValue: z.ZodObject<{
        page: z.ZodOptional<z.ZodArray<z.ZodString>>;
        includePrivate: z.ZodOptional<z.ZodArray<z.ZodString>>;
        cardResearch: z.ZodOptional<z.ZodArray<z.ZodString>>;
        includeTotal: z.ZodOptional<z.ZodArray<z.ZodString>>;
        mode: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
    sort: z.ZodNullable<z.ZodArray<z.ZodString>>;
}, z.core.$strict>;
export type DirectoryRenderVariant = z.infer<typeof DirectoryRenderVariantSchema>;
/**
 * Request shape allowed for one signed-out directory render kind.
 *
 * @shared primitive:multi signed-out page render allow-list; not direct because it governs header-scoped render requests across multiple endpoints
 * @usedByEndpoint none:external-root
 * @contractShape http.directory-render-rule
 * @contractRole canonical
 * @ownerModule http/directory-render.ts
 */
export declare const DirectoryRenderRuleSchema: z.ZodObject<{
    method: z.ZodEnum<{
        GET: "GET";
        POST: "POST";
    }>;
    path: z.ZodString;
    subject: z.ZodEnum<{
        none: "none";
        required: "required";
    }>;
    minSize: z.ZodInt;
    maxSize: z.ZodInt;
    variant: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        allowedParameter: z.ZodArray<z.ZodString>;
        requiredParameter: z.ZodArray<z.ZodString>;
        repeatableParameter: z.ZodArray<z.ZodString>;
        exactOneOfParameter: z.ZodArray<z.ZodString>;
        allowedValue: z.ZodObject<{
            page: z.ZodOptional<z.ZodArray<z.ZodString>>;
            includePrivate: z.ZodOptional<z.ZodArray<z.ZodString>>;
            cardResearch: z.ZodOptional<z.ZodArray<z.ZodString>>;
            includeTotal: z.ZodOptional<z.ZodArray<z.ZodString>>;
            mode: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>;
        sort: z.ZodNullable<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type DirectoryRenderRule = z.infer<typeof DirectoryRenderRuleSchema>;
export declare const DIRECTORY_RENDER_RULE: {
    readonly "people-sitemap": {
        readonly method: "POST";
        readonly path: "/v1/people/search";
        readonly subject: "none";
        readonly minSize: 1;
        readonly maxSize: 100;
        readonly variant: [{
            readonly name: "default";
            readonly allowedParameter: ["page", "size", "includePrivate", "cursor"];
            readonly requiredParameter: ["size", "includePrivate"];
            readonly repeatableParameter: [];
            readonly exactOneOfParameter: [];
            readonly allowedValue: {
                readonly page: ["0"];
                readonly includePrivate: ["false"];
            };
            readonly sort: [];
        }];
    };
    readonly "news-sitemap": {
        readonly method: "GET";
        readonly path: "/v1/news";
        readonly subject: "none";
        readonly minSize: 1;
        readonly maxSize: 108;
        readonly variant: [{
            readonly name: "thin";
            readonly allowedParameter: ["page", "size", "mode", "cursor"];
            readonly requiredParameter: ["size", "mode"];
            readonly repeatableParameter: [];
            readonly exactOneOfParameter: [];
            readonly allowedValue: {
                readonly page: ["0"];
                readonly mode: ["thin"];
            };
            readonly sort: [];
        }, {
            readonly name: "author-initial";
            readonly allowedParameter: ["page", "size", "authorInitial", "letter", "cursor"];
            readonly requiredParameter: ["size"];
            readonly repeatableParameter: [];
            readonly exactOneOfParameter: ["authorInitial", "letter"];
            readonly allowedValue: {
                readonly page: ["0"];
            };
            readonly sort: [];
        }];
    };
    readonly "article-rail": {
        readonly method: "GET";
        readonly path: "/v1/news";
        readonly subject: "required";
        readonly minSize: 5;
        readonly maxSize: 5;
        readonly variant: [{
            readonly name: "default";
            readonly allowedParameter: ["page", "size", "category", "sort", "includeTotal"];
            readonly requiredParameter: ["size", "category", "sort"];
            readonly repeatableParameter: ["sort"];
            readonly exactOneOfParameter: [];
            readonly allowedValue: {
                readonly page: ["0"];
                readonly includeTotal: ["true", "false"];
            };
            readonly sort: ["publishedAt,desc", "createdAt,desc", "id,desc"];
        }];
    };
    readonly "entity-card-rail": {
        readonly method: "GET";
        readonly path: "/v1/news";
        readonly subject: "none";
        readonly minSize: 25;
        readonly maxSize: 25;
        readonly variant: [{
            readonly name: "default";
            readonly allowedParameter: ["page", "size", "owner.entityId", "sort", "includeTotal"];
            readonly requiredParameter: ["size", "owner.entityId", "sort"];
            readonly repeatableParameter: ["sort"];
            readonly exactOneOfParameter: [];
            readonly allowedValue: {
                readonly page: ["0"];
                readonly includeTotal: ["true"];
            };
            readonly sort: ["publishedAt,desc", "id,desc"];
        }];
    };
    readonly "tag-existence": {
        readonly method: "POST";
        readonly path: "/v1/entities/search";
        readonly subject: "none";
        readonly minSize: 1;
        readonly maxSize: 1;
        readonly variant: [{
            readonly name: "default";
            readonly allowedParameter: ["page", "size", "includePrivate", "cardResearch", "sort"];
            readonly requiredParameter: ["size", "includePrivate", "cardResearch", "sort"];
            readonly repeatableParameter: ["sort"];
            readonly exactOneOfParameter: [];
            readonly allowedValue: {
                readonly page: ["0"];
                readonly includePrivate: ["false"];
                readonly cardResearch: ["true"];
            };
            readonly sort: ["updatedAt,desc"];
        }];
    };
    readonly "published-companies": {
        readonly method: "POST";
        readonly path: "/v1/entities/search";
        readonly subject: "required";
        readonly minSize: 30;
        readonly maxSize: 30;
        readonly variant: [{
            readonly name: "default";
            readonly allowedParameter: ["page", "size", "includePrivate", "cardResearch", "sort"];
            readonly requiredParameter: ["size", "includePrivate", "cardResearch"];
            readonly repeatableParameter: ["sort"];
            readonly exactOneOfParameter: [];
            readonly allowedValue: {
                readonly page: ["0"];
                readonly includePrivate: ["false"];
                readonly cardResearch: ["true"];
            };
            readonly sort: null;
        }];
    };
    readonly "published-investors": {
        readonly method: "POST";
        readonly path: "/v1/entities/search";
        readonly subject: "required";
        readonly minSize: 30;
        readonly maxSize: 30;
        readonly variant: [{
            readonly name: "default";
            readonly allowedParameter: ["page", "size", "includePrivate", "cardResearch", "sort"];
            readonly requiredParameter: ["size", "includePrivate", "cardResearch"];
            readonly repeatableParameter: ["sort"];
            readonly exactOneOfParameter: [];
            readonly allowedValue: {
                readonly page: ["0"];
                readonly includePrivate: ["false"];
                readonly cardResearch: ["true"];
            };
            readonly sort: null;
        }];
    };
    readonly "published-people": {
        readonly method: "POST";
        readonly path: "/v1/people/search";
        readonly subject: "required";
        readonly minSize: 30;
        readonly maxSize: 30;
        readonly variant: [{
            readonly name: "default";
            readonly allowedParameter: ["page", "size", "includePrivate", "sort"];
            readonly requiredParameter: ["size", "includePrivate"];
            readonly repeatableParameter: ["sort"];
            readonly exactOneOfParameter: [];
            readonly allowedValue: {
                readonly page: ["0"];
                readonly includePrivate: ["false"];
            };
            readonly sort: null;
        }];
    };
};
