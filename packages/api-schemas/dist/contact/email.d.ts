import { z } from "zod/v4";
declare const ContactEmailSchemaDefinition: z.ZodObject<{
    body: z.ZodString;
    intentId: z.ZodUUID;
    permit: z.ZodString;
    recipient: z.ZodString;
    senderId: z.ZodUUID;
    subject: z.ZodString;
}, z.core.$strip>;
type ContactEmailDefinition = z.infer<typeof ContactEmailSchemaDefinition>;
export interface ContactEmailSchemaInput extends z.input<typeof ContactEmailSchemaDefinition> {
}
/**
 * @openapiSchema ContactEmail
 * @contractShape contact.email
 * @contractRole canonical
 */
export declare const ContactEmailSchema: z.ZodType<ContactEmailDefinition, ContactEmailSchemaInput>;
export type ContactEmail = z.infer<typeof ContactEmailSchema>;
export {};
