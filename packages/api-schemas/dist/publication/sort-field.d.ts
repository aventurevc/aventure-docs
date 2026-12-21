import { z } from "zod/v4";
/**
 * Sortable fields for public content cards.
 *
 * @openapiSchema PublicationSortField
 * @contractShape publication.sort-field
 * @contractRole canonical
 */
export declare const PublicationSortFieldSchema: z.ZodEnum<{
    CONTENT_ID: "CONTENT_ID";
    CONTENT_TYPE: "CONTENT_TYPE";
    CREATED_AT: "CREATED_AT";
    PUBLISHED_AT: "PUBLISHED_AT";
    RELATION: "RELATION";
    TITLE: "TITLE";
    TOPIC: "TOPIC";
    UPDATED_AT: "UPDATED_AT";
    YEAR: "YEAR";
}>;
export type PublicationSortField = z.infer<typeof PublicationSortFieldSchema>;
