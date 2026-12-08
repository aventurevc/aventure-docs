import { z } from "zod/v4";
/**
 * Resolved person mention in news content - hyperlink to a person detected in article text
 *
 * @openapiSchema NewsResolvedPersonLink
 * @contractShape news.resolved-person-link
 * @contractRole canonical
 */
export declare const NewsResolvedPersonLinkSchema: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    href: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    matchStatus: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        approved: "approved";
        "auto-match": "auto-match";
        "needs-review": "needs-review";
        rejected: "rejected";
    }>>>;
    mention: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    personId: z.ZodUUID;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
export interface NewsResolvedPersonLinkSchemaInput extends z.input<typeof NewsResolvedPersonLinkSchema> {
}
export type NewsResolvedPersonLink = z.infer<typeof NewsResolvedPersonLinkSchema>;
