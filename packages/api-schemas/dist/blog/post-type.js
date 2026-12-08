// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Where a collected blog post came from
 *
 * @openapiSchema BlogPostType
 * @contractShape blog.post-type
 * @contractRole canonical
 */
export const BlogPostTypeSchema = z.enum([
    "aventureBlog",
    "personalBlog",
    "employerBlog",
    "linkedin",
    "xTwitter",
    "medium",
    "substack",
    "other",
]);
