import { z } from "zod/v4";
declare const ContactEmailTemplateListSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    name: z.ZodString;
    revision: z.ZodInt;
    templateId: z.ZodUUID;
}, z.core.$strip>;
type ContactEmailTemplateListDefinition = z.infer<typeof ContactEmailTemplateListSchemaDefinition>;
export interface ContactEmailTemplateListSchemaInput extends z.input<typeof ContactEmailTemplateListSchemaDefinition> {
}
/**
 * Revision summary for one personal outreach email template version.
 *
 * @openapiSchema ContactEmailTemplateList
 * @contractShape contact.email-template-list
 * @contractRole canonical
 */
export declare const ContactEmailTemplateListSchema: z.ZodType<ContactEmailTemplateListDefinition, ContactEmailTemplateListSchemaInput>;
export type ContactEmailTemplateList = z.infer<typeof ContactEmailTemplateListSchema>;
export {};
