import { z } from "zod/v4";
declare const ContactOutreachEntitySchemaDefinition: z.ZodObject<{
    acceptedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    entityId: z.ZodUUID;
    markedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
type ContactOutreachEntityDefinition = z.infer<typeof ContactOutreachEntitySchemaDefinition>;
export interface ContactOutreachEntitySchemaInput extends z.input<typeof ContactOutreachEntitySchemaDefinition> {
}
/**
 * Latest manual mark and accepted-email timestamps across an entity's currently associated public contacts.
 *
 * @openapiSchema ContactOutreachEntity
 * @contractShape contact.outreach-entity
 * @contractRole canonical
 */
export declare const ContactOutreachEntitySchema: z.ZodType<ContactOutreachEntityDefinition, ContactOutreachEntitySchemaInput>;
export type ContactOutreachEntity = z.infer<typeof ContactOutreachEntitySchema>;
export {};
