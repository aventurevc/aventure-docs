import { z } from "zod/v4";
/**
 * Social platform that published an externally-authored post.
 *
 * @openapiSchema ExternalSocialPostPlatform
 * @contractShape external.social-post-platform
 * @contractRole canonical
 */
export declare const ExternalSocialPostPlatformSchema: z.ZodEnum<{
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
export type ExternalSocialPostPlatform = z.infer<typeof ExternalSocialPostPlatformSchema>;
