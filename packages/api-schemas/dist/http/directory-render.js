// Generated alternate api-schemas support copy from TypeScript source api-schemas/http/directory-render.ts
// Generated from src/main/resources/config/frontend-directory-render.json by scripts/build-directory-render.mjs. Do not edit.
import { z } from "zod/v4";
export const DIRECTORY_RENDER_PURPOSE_HEADER = "X-Aventure-Directory-Render";
export const DIRECTORY_RENDER_SUBJECT_HEADER = "X-Aventure-Directory-Render-Subject";
/**
 * Supported signed-out front-end directory render kinds.
 *
 * @shared primitive:multi signed-out page render allow-list; not direct because it governs header-scoped render requests across multiple endpoints
 * @usedByEndpoint none:external-root
 * @contractShape http.directory-render-purpose
 * @contractRole canonical
 * @ownerModule http/directory-render.ts
 */
export const DirectoryRenderPurposeSchema = z.enum([
    "people-sitemap",
    "news-sitemap",
    "article-rail",
    "entity-card-rail",
    "tag-existence",
    "published-companies",
    "published-investors",
    "published-people",
]);
/**
 * Allowed query parameter values for a signed-out directory render variant.
 *
 * @shared primitive:multi signed-out page render allow-list; not direct because it governs header-scoped render requests across multiple endpoints
 * @usedBySchema DirectoryRenderVariantSchema
 * @contractShape http.directory-render-allowed-value
 * @contractRole canonical
 * @ownerModule http/directory-render.ts
 */
export const DirectoryRenderAllowedValueSchema = z.strictObject({
    page: z.array(z.string()).optional(),
    includePrivate: z.array(z.string()).optional(),
    cardResearch: z.array(z.string()).optional(),
    includeTotal: z.array(z.string()).optional(),
    mode: z.array(z.string()).optional(),
});
/**
 * Parameter allow-list for one variant of a signed-out directory render kind.
 *
 * @shared primitive:multi signed-out page render allow-list; not direct because it governs header-scoped render requests across multiple endpoints
 * @usedBySchema DirectoryRenderRuleSchema
 * @contractShape http.directory-render-variant
 * @contractRole canonical
 * @ownerModule http/directory-render.ts
 */
export const DirectoryRenderVariantSchema = z.strictObject({
    name: z.string(),
    allowedParameter: z.array(z.string()),
    requiredParameter: z.array(z.string()),
    repeatableParameter: z.array(z.string()),
    exactOneOfParameter: z.array(z.string()),
    allowedValue: DirectoryRenderAllowedValueSchema,
    sort: z.array(z.string()).nullable(),
});
/**
 * Request shape allowed for one signed-out directory render kind.
 *
 * @shared primitive:multi signed-out page render allow-list; not direct because it governs header-scoped render requests across multiple endpoints
 * @usedByEndpoint none:external-root
 * @contractShape http.directory-render-rule
 * @contractRole canonical
 * @ownerModule http/directory-render.ts
 */
export const DirectoryRenderRuleSchema = z.strictObject({
    method: z.enum(["GET", "POST"]),
    path: z.string(),
    subject: z.enum(["none", "required"]),
    minSize: z.int().positive(),
    maxSize: z.int().positive(),
    variant: z.array(DirectoryRenderVariantSchema).min(1),
});
export const DIRECTORY_RENDER_RULE = {
    "people-sitemap": {
        method: "POST",
        path: "/v1/people/search",
        subject: "none",
        minSize: 1,
        maxSize: 100,
        variant: [
            {
                name: "default",
                allowedParameter: ["page", "size", "includePrivate", "cursor"],
                requiredParameter: ["size", "includePrivate"],
                repeatableParameter: [],
                exactOneOfParameter: [],
                allowedValue: {
                    page: ["0"],
                    includePrivate: ["false"],
                },
                sort: [],
            },
        ],
    },
    "news-sitemap": {
        method: "GET",
        path: "/v1/news",
        subject: "none",
        minSize: 1,
        maxSize: 108,
        variant: [
            {
                name: "thin",
                allowedParameter: ["page", "size", "mode", "cursor"],
                requiredParameter: ["size", "mode"],
                repeatableParameter: [],
                exactOneOfParameter: [],
                allowedValue: {
                    page: ["0"],
                    mode: ["thin"],
                },
                sort: [],
            },
            {
                name: "author-initial",
                allowedParameter: ["page", "size", "authorInitial", "letter", "cursor"],
                requiredParameter: ["size"],
                repeatableParameter: [],
                exactOneOfParameter: ["authorInitial", "letter"],
                allowedValue: {
                    page: ["0"],
                },
                sort: [],
            },
        ],
    },
    "article-rail": {
        method: "GET",
        path: "/v1/news",
        subject: "required",
        minSize: 5,
        maxSize: 5,
        variant: [
            {
                name: "default",
                allowedParameter: ["page", "size", "category", "sort", "includeTotal"],
                requiredParameter: ["size", "category", "sort"],
                repeatableParameter: ["sort"],
                exactOneOfParameter: [],
                allowedValue: {
                    page: ["0"],
                    includeTotal: ["true", "false"],
                },
                sort: ["publishedAt,desc", "createdAt,desc", "id,desc"],
            },
        ],
    },
    "entity-card-rail": {
        method: "GET",
        path: "/v1/news",
        subject: "none",
        minSize: 25,
        maxSize: 25,
        variant: [
            {
                name: "default",
                allowedParameter: ["page", "size", "owner.entityId", "sort", "includeTotal"],
                requiredParameter: ["size", "owner.entityId", "sort"],
                repeatableParameter: ["sort"],
                exactOneOfParameter: [],
                allowedValue: {
                    page: ["0"],
                    includeTotal: ["true"],
                },
                sort: ["publishedAt,desc", "id,desc"],
            },
        ],
    },
    "tag-existence": {
        method: "POST",
        path: "/v1/entities/search",
        subject: "none",
        minSize: 1,
        maxSize: 1,
        variant: [
            {
                name: "default",
                allowedParameter: ["page", "size", "includePrivate", "cardResearch", "sort"],
                requiredParameter: ["size", "includePrivate", "cardResearch", "sort"],
                repeatableParameter: ["sort"],
                exactOneOfParameter: [],
                allowedValue: {
                    page: ["0"],
                    includePrivate: ["false"],
                    cardResearch: ["true"],
                },
                sort: ["updatedAt,desc"],
            },
        ],
    },
    "published-companies": {
        method: "POST",
        path: "/v1/entities/search",
        subject: "required",
        minSize: 30,
        maxSize: 30,
        variant: [
            {
                name: "default",
                allowedParameter: ["page", "size", "includePrivate", "cardResearch", "sort"],
                requiredParameter: ["size", "includePrivate", "cardResearch"],
                repeatableParameter: ["sort"],
                exactOneOfParameter: [],
                allowedValue: {
                    page: ["0"],
                    includePrivate: ["false"],
                    cardResearch: ["true"],
                },
                sort: null,
            },
        ],
    },
    "published-investors": {
        method: "POST",
        path: "/v1/entities/search",
        subject: "required",
        minSize: 30,
        maxSize: 30,
        variant: [
            {
                name: "default",
                allowedParameter: ["page", "size", "includePrivate", "cardResearch", "sort"],
                requiredParameter: ["size", "includePrivate", "cardResearch"],
                repeatableParameter: ["sort"],
                exactOneOfParameter: [],
                allowedValue: {
                    page: ["0"],
                    includePrivate: ["false"],
                    cardResearch: ["true"],
                },
                sort: null,
            },
        ],
    },
    "published-people": {
        method: "POST",
        path: "/v1/people/search",
        subject: "required",
        minSize: 30,
        maxSize: 30,
        variant: [
            {
                name: "default",
                allowedParameter: ["page", "size", "includePrivate", "sort"],
                requiredParameter: ["size", "includePrivate"],
                repeatableParameter: ["sort"],
                exactOneOfParameter: [],
                allowedValue: {
                    page: ["0"],
                    includePrivate: ["false"],
                },
                sort: null,
            },
        ],
    },
};
