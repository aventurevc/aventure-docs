import { z } from "zod/v4";
declare const ContactOutreachMutationSchemaDefinition: z.ZodObject<{
    contacted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    personId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
}, z.core.$strip>;
type ContactOutreachMutationDefinition = z.infer<typeof ContactOutreachMutationSchemaDefinition>;
export interface ContactOutreachMutationSchemaInput extends z.input<typeof ContactOutreachMutationSchemaDefinition> {
}
/**
 * Set or clear manual contacted status for 1 to 100 people without changing sent-email counts.
 *
 * @openapiSchema ContactOutreachMutation
 * @contractShape contact.outreach-mutation
 * @contractRole canonical
 */
export declare const ContactOutreachMutationSchema: z.ZodType<ContactOutreachMutationDefinition, ContactOutreachMutationSchemaInput>;
export type ContactOutreachMutation = z.infer<typeof ContactOutreachMutationSchema>;
export {};
