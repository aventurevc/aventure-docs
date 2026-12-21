import { z } from "zod/v4";
declare const SavedListNewsMembershipSchemaDefinition: z.ZodObject<{
    newsId: z.ZodArray<z.ZodInt>;
}, z.core.$strip>;
type SavedListNewsMembershipDefinition = z.infer<typeof SavedListNewsMembershipSchemaDefinition>;
export interface SavedListNewsMembershipSchemaInput extends z.input<typeof SavedListNewsMembershipSchemaDefinition> {
}
/**
 * Canonical saved-list news membership payload.
 *
 * @openapiSchema SavedListNewsMembership
 * @contractShape saved.list-news-membership
 * @contractRole canonical
 */
export declare const SavedListNewsMembershipSchema: z.ZodType<SavedListNewsMembershipDefinition, SavedListNewsMembershipSchemaInput>;
export type SavedListNewsMembership = z.infer<typeof SavedListNewsMembershipSchema>;
export {};
