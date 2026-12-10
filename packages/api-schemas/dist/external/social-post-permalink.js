// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ExternalSocialPostPlatformSchema } from "./social-post-platform.js";
const ExternalSocialPostPermalinkSchemaDefinition = z.object({
    /** The platform's own identifier for this post, parsed from the URL when it exposes one. */
    externalPostId: z.string().nullish(),
    platform: ExternalSocialPostPlatformSchema,
    /** Absolute URL of the post on its platform. */
    url: z.string(),
});
/**
 * Canonical URL, platform, and provider identifier for an external social post.
 *
 * @openapiSchema ExternalSocialPostPermalink
 * @contractShape external.social-post-permalink
 * @contractRole canonical
 */
export const ExternalSocialPostPermalinkSchema = ExternalSocialPostPermalinkSchemaDefinition;
