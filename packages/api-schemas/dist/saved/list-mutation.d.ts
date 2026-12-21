import { z } from "zod/v4";
declare const SavedListMutationSchemaDefinition: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type SavedListMutationDefinition = z.infer<typeof SavedListMutationSchemaDefinition>;
export interface SavedListMutationSchemaInput extends z.input<typeof SavedListMutationSchemaDefinition> {
}
/**
 * Canonical saved-list mutation payload for RFC 7396 merge-patch updates.
 *
 * @openapiSchema SavedListMutation
 * @contractShape saved.list-mutation
 * @contractRole canonical
 */
export declare const SavedListMutationSchema: z.ZodType<SavedListMutationDefinition, SavedListMutationSchemaInput>;
export type SavedListMutation = z.infer<typeof SavedListMutationSchema>;
export {};
