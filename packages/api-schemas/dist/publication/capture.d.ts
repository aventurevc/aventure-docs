import { z } from "zod/v4";
declare const PublicationCaptureSchemaDefinition: z.ZodObject<{
    filter: z.ZodType<{
        contentType?: "blogPost" | "externalSocialPost" | "newsArticle" | "repository" | "repositoryOwner" | "researchPaper" | "webPage" | "webSite" | null | undefined;
        relation?: "about" | "by" | null | undefined;
        topic?: string | null | undefined;
        year?: number | null | undefined;
    }, import("./filter.ts").PublicationFilterSchemaInput, z.core.$ZodTypeInternals<{
        contentType?: "blogPost" | "externalSocialPost" | "newsArticle" | "repository" | "repositoryOwner" | "researchPaper" | "webPage" | "webSite" | null | undefined;
        relation?: "about" | "by" | null | undefined;
        topic?: string | null | undefined;
        year?: number | null | undefined;
    }, import("./filter.ts").PublicationFilterSchemaInput>>;
    includePrivate: z.ZodBoolean;
    ownerEntityId: z.ZodUUID;
    page: z.ZodInt;
    size: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    sort: z.ZodArray<z.ZodType<{
        descending: boolean;
        field: "CONTENT_ID" | "CONTENT_TYPE" | "CREATED_AT" | "PUBLISHED_AT" | "RELATION" | "TITLE" | "TOPIC" | "UPDATED_AT" | "YEAR";
    }, import("./sort-order.ts").PublicationSortOrderSchemaInput, z.core.$ZodTypeInternals<{
        descending: boolean;
        field: "CONTENT_ID" | "CONTENT_TYPE" | "CREATED_AT" | "PUBLISHED_AT" | "RELATION" | "TITLE" | "TOPIC" | "UPDATED_AT" | "YEAR";
    }, import("./sort-order.ts").PublicationSortOrderSchemaInput>>>;
}, z.core.$strip>;
type PublicationCaptureDefinition = z.infer<typeof PublicationCaptureSchemaDefinition>;
export interface PublicationCaptureSchemaInput extends z.input<typeof PublicationCaptureSchemaDefinition> {
}
/**
 * Select one page of a company's Library to request screenshot capture.
 *
 * @openapiSchema PublicationCapture
 * @contractShape publication.capture
 * @contractRole canonical
 */
export declare const PublicationCaptureSchema: z.ZodType<PublicationCaptureDefinition, PublicationCaptureSchemaInput>;
export type PublicationCapture = z.infer<typeof PublicationCaptureSchema>;
export {};
