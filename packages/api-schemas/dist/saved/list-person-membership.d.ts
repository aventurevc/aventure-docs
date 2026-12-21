import { z } from "zod/v4";
declare const SavedListPersonMembershipSchemaDefinition: z.ZodObject<{
    personId: z.ZodArray<z.ZodUUID>;
}, z.core.$strip>;
type SavedListPersonMembershipDefinition = z.infer<typeof SavedListPersonMembershipSchemaDefinition>;
export interface SavedListPersonMembershipSchemaInput extends z.input<typeof SavedListPersonMembershipSchemaDefinition> {
}
/**
 * Canonical saved-list person membership payload.
 *
 * @openapiSchema SavedListPersonMembership
 * @contractShape saved.list-person-membership
 * @contractRole canonical
 */
export declare const SavedListPersonMembershipSchema: z.ZodType<SavedListPersonMembershipDefinition, SavedListPersonMembershipSchemaInput>;
export type SavedListPersonMembership = z.infer<typeof SavedListPersonMembershipSchema>;
export {};
