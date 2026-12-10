import { z } from "zod/v4";
declare const ExternalSocialPostPermalinkSchemaDefinition: z.ZodObject<{
    externalPostId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    platform: z.ZodEnum<{
        facebook: "facebook";
        instagram: "instagram";
        linkedin: "linkedin";
        other: "other";
        reddit: "reddit";
        threads: "threads";
        tiktok: "tiktok";
        xTwitter: "xTwitter";
        youtube: "youtube";
    }>;
    url: z.ZodString;
}, z.core.$strip>;
type ExternalSocialPostPermalinkDefinition = z.infer<typeof ExternalSocialPostPermalinkSchemaDefinition>;
export interface ExternalSocialPostPermalinkSchemaInput extends z.input<typeof ExternalSocialPostPermalinkSchemaDefinition> {
}
/**
 * Canonical URL, platform, and provider identifier for an external social post.
 *
 * @openapiSchema ExternalSocialPostPermalink
 * @contractShape external.social-post-permalink
 * @contractRole canonical
 */
export declare const ExternalSocialPostPermalinkSchema: z.ZodType<ExternalSocialPostPermalinkDefinition, ExternalSocialPostPermalinkSchemaInput>;
export type ExternalSocialPostPermalink = z.infer<typeof ExternalSocialPostPermalinkSchema>;
export {};
