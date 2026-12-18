import { z } from "zod/v4";
declare const ContactEmailTemplateSchemaDefinition: z.ZodObject<{
    body: z.ZodString;
    createdAt: z.ZodISODateTime;
    name: z.ZodString;
    revision: z.ZodInt;
    subject: z.ZodString;
    templateId: z.ZodUUID;
}, z.core.$strip>;
type ContactEmailTemplateDefinition = z.infer<typeof ContactEmailTemplateSchemaDefinition>;
export interface ContactEmailTemplateSchemaInput extends z.input<typeof ContactEmailTemplateSchemaDefinition> {
}
/**
 * One immutable revision of an encrypted personal outreach email template owned by the caller.
 *
 * @openapiSchema ContactEmailTemplate
 * @contractShape contact.email-template
 * @contractRole canonical
 */
export declare const ContactEmailTemplateSchema: z.ZodType<ContactEmailTemplateDefinition, ContactEmailTemplateSchemaInput>;
export type ContactEmailTemplate = z.infer<typeof ContactEmailTemplateSchema>;
export {};
