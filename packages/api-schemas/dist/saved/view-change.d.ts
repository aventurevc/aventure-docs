import { z } from "zod/v4";
/**
 * Latest change in a saved view's number of results between two checks, with the records that newly match and those that no longer match.
 *
 * @openapiSchema SavedViewChange
 * @contractShape saved.view-change
 * @contractRole canonical
 */
export declare const SavedViewChangeSchema: z.ZodObject<{
    added: z.ZodArray<z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>>;
    count: z.ZodInt;
    foundAt: z.ZodISODateTime;
    previousCheckedAt: z.ZodISODateTime;
    previousCount: z.ZodInt;
    removed: z.ZodArray<z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export interface SavedViewChangeSchemaInput extends z.input<typeof SavedViewChangeSchema> {
}
export type SavedViewChange = z.infer<typeof SavedViewChangeSchema>;
