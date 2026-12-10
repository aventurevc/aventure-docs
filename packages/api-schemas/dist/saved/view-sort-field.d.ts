import { z } from "zod/v4";
/**
 * Saved sort selection for a view
 *
 * @openapiSchema SavedViewSortField
 * @contractShape saved.view-sort-field
 * @contractRole canonical
 */
export declare const SavedViewSortFieldSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodString;
}, z.core.$strip>;
export interface SavedViewSortFieldSchemaInput extends z.input<typeof SavedViewSortFieldSchema> {
}
export type SavedViewSortField = z.infer<typeof SavedViewSortFieldSchema>;
