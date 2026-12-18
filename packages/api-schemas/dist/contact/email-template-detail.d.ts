import { z } from "zod/v4";
declare const ContactEmailTemplateDetailSchemaDefinition: z.ZodObject<{
    revision: z.ZodArray<z.ZodType<{
        createdAt: string;
        name: string;
        revision: number;
        templateId: string;
    }, import("./email-template-list.ts").ContactEmailTemplateListSchemaInput, z.core.$ZodTypeInternals<{
        createdAt: string;
        name: string;
        revision: number;
        templateId: string;
    }, import("./email-template-list.ts").ContactEmailTemplateListSchemaInput>>>;
    template: z.ZodType<{
        body: string;
        createdAt: string;
        name: string;
        revision: number;
        subject: string;
        templateId: string;
    }, import("./email-template.ts").ContactEmailTemplateSchemaInput, z.core.$ZodTypeInternals<{
        body: string;
        createdAt: string;
        name: string;
        revision: number;
        subject: string;
        templateId: string;
    }, import("./email-template.ts").ContactEmailTemplateSchemaInput>>;
}, z.core.$strip>;
type ContactEmailTemplateDetailDefinition = z.infer<typeof ContactEmailTemplateDetailSchemaDefinition>;
export interface ContactEmailTemplateDetailSchemaInput extends z.input<typeof ContactEmailTemplateDetailSchemaDefinition> {
}
/**
 * Selected or latest revision of a personal outreach email template with its full revision history.
 *
 * @openapiSchema ContactEmailTemplateDetail
 * @contractShape contact.email-template-detail
 * @contractRole canonical
 */
export declare const ContactEmailTemplateDetailSchema: z.ZodType<ContactEmailTemplateDetailDefinition, ContactEmailTemplateDetailSchemaInput>;
export type ContactEmailTemplateDetail = z.infer<typeof ContactEmailTemplateDetailSchema>;
export {};
