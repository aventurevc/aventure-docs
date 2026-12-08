import { z } from "zod/v4";
/**
 * Where a collected blog post came from
 *
 * @openapiSchema BlogPostType
 * @contractShape blog.post-type
 * @contractRole canonical
 */
export declare const BlogPostTypeSchema: z.ZodEnum<{
    aventureBlog: "aventureBlog";
    employerBlog: "employerBlog";
    linkedin: "linkedin";
    medium: "medium";
    other: "other";
    personalBlog: "personalBlog";
    substack: "substack";
    xTwitter: "xTwitter";
}>;
export type BlogPostType = z.infer<typeof BlogPostTypeSchema>;
