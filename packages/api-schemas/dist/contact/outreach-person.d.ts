import { z } from "zod/v4";
declare const ContactOutreachPersonSchemaDefinition: z.ZodObject<{
    acceptedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    markedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    personId: z.ZodUUID;
}, z.core.$strip>;
type ContactOutreachPersonDefinition = z.infer<typeof ContactOutreachPersonSchemaDefinition>;
export interface ContactOutreachPersonSchemaInput extends z.input<typeof ContactOutreachPersonSchemaDefinition> {
}
/**
 * Outreach timestamps for one requested person; absent timestamps indicate no recorded activity.
 *
 * @openapiSchema ContactOutreachPerson
 * @contractShape contact.outreach-person
 * @contractRole canonical
 */
export declare const ContactOutreachPersonSchema: z.ZodType<ContactOutreachPersonDefinition, ContactOutreachPersonSchemaInput>;
export type ContactOutreachPerson = z.infer<typeof ContactOutreachPersonSchema>;
export {};
