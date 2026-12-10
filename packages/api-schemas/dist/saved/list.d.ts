import { z } from "zod/v4";
declare const SavedListSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    entityCount: z.ZodInt;
    entityId: z.ZodArray<z.ZodUUID>;
    id: z.ZodInt;
    newsCount: z.ZodOptional<z.ZodInt>;
    newsId: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    personCount: z.ZodInt;
    personId: z.ZodArray<z.ZodUUID>;
    title: z.ZodString;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
type SavedListDefinition = z.infer<typeof SavedListSchemaDefinition>;
export interface SavedListSchemaInput extends z.input<typeof SavedListSchemaDefinition> {
}
/**
 * Canonical saved-list resource with entity, person, and news membership state.
 *
 * @openapiSchema SavedList
 * @contractShape saved.list
 * @contractRole canonical
 */
export declare const SavedListSchema: z.ZodType<SavedListDefinition, SavedListSchemaInput>;
export type SavedList = z.infer<typeof SavedListSchema>;
export {};
