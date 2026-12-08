import { z } from "zod/v4";
/**
 * Resolved entity mention in news content - hyperlink to an entity detected in article text
 *
 * @openapiSchema NewsResolvedEntityLink
 * @contractShape news.resolved-entity-link
 * @contractRole canonical
 */
export declare const NewsResolvedEntityLinkSchema: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    entityId: z.ZodUUID;
    href: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    internal: z.ZodBoolean;
    matchStatus: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        approved: "approved";
        "auto-match": "auto-match";
        "needs-review": "needs-review";
        rejected: "rejected";
    }>>>;
    mention: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
export interface NewsResolvedEntityLinkSchemaInput extends z.input<typeof NewsResolvedEntityLinkSchema> {
}
export type NewsResolvedEntityLink = z.infer<typeof NewsResolvedEntityLinkSchema>;
