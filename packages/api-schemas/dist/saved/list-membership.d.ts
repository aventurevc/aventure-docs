import { z } from "zod/v4";
declare const SavedListMembershipSchemaDefinition: z.ZodObject<{
    entityId: z.ZodArray<z.ZodUUID>;
}, z.core.$strip>;
type SavedListMembershipDefinition = z.infer<typeof SavedListMembershipSchemaDefinition>;
export interface SavedListMembershipSchemaInput extends z.input<typeof SavedListMembershipSchemaDefinition> {
}
/**
 * Canonical saved-list membership payload.
 *
 * @openapiSchema SavedListMembership
 * @contractShape saved.list-membership
 * @contractRole canonical
 */
export declare const SavedListMembershipSchema: z.ZodType<SavedListMembershipDefinition, SavedListMembershipSchemaInput>;
export type SavedListMembership = z.infer<typeof SavedListMembershipSchema>;
export {};
