import { z } from "zod/v4";
declare const SortOrderPersonSortFieldSchemaDefinition: z.ZodObject<{
    descending: z.ZodBoolean;
    field: z.ZodEnum<{
        AMOUNT_INVESTED: "AMOUNT_INVESTED";
        CREATED_AT: "CREATED_AT";
        FIRST_NAME: "FIRST_NAME";
        FULL_NAME: "FULL_NAME";
        GENDER: "GENDER";
        ID: "ID";
        LAST_NAME: "LAST_NAME";
        SLUG: "SLUG";
        STATUS: "STATUS";
        TOTAL_INVESTMENTS: "TOTAL_INVESTMENTS";
        UPDATED_AT: "UPDATED_AT";
    }>;
    sortKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type SortOrderPersonSortFieldDefinition = z.infer<typeof SortOrderPersonSortFieldSchemaDefinition>;
export interface SortOrderPersonSortFieldSchemaInput extends z.input<typeof SortOrderPersonSortFieldSchemaDefinition> {
}
/**
 * Single sort term: which enumerated sort field to use and whether direction is descending.
 *
 * @openapiSchema SortOrderPersonSortField
 * @contractShape sort.order-person-sort-field
 * @contractRole canonical
 */
export declare const SortOrderPersonSortFieldSchema: z.ZodType<SortOrderPersonSortFieldDefinition, SortOrderPersonSortFieldSchemaInput>;
export type SortOrderPersonSortField = z.infer<typeof SortOrderPersonSortFieldSchema>;
export {};
