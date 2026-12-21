import { z } from "zod/v4";
declare const PublicationSortOrderSchemaDefinition: z.ZodObject<{
    descending: z.ZodBoolean;
    field: z.ZodEnum<{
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
}, z.core.$strip>;
type PublicationSortOrderDefinition = z.infer<typeof PublicationSortOrderSchemaDefinition>;
export interface PublicationSortOrderSchemaInput extends z.input<typeof PublicationSortOrderSchemaDefinition> {
}
/**
 * A sort term for selecting Library screenshots.
 *
 * @openapiSchema PublicationSortOrder
 * @contractShape publication.sort-order
 * @contractRole canonical
 */
export declare const PublicationSortOrderSchema: z.ZodType<PublicationSortOrderDefinition, PublicationSortOrderSchemaInput>;
export type PublicationSortOrder = z.infer<typeof PublicationSortOrderSchema>;
export {};
