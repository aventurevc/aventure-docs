import { z } from "zod/v4";
declare const ContactEmailTemplateMutationSchemaDefinition: z.ZodObject<{
    body: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    expectedRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    restoreRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    subject: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    templateId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type ContactEmailTemplateMutationDefinition = z.infer<typeof ContactEmailTemplateMutationSchemaDefinition>;
export interface ContactEmailTemplateMutationSchemaInput extends z.input<typeof ContactEmailTemplateMutationSchemaDefinition> {
}
/**
 * Create a personal outreach template, append an edited revision, or restore an earlier revision as the newest immutable revision. Updates require expectedRevision.
 *
 * @openapiSchema ContactEmailTemplateMutation
 * @contractShape contact.email-template-mutation
 * @contractRole canonical
 */
export declare const ContactEmailTemplateMutationSchema: z.ZodType<ContactEmailTemplateMutationDefinition, ContactEmailTemplateMutationSchemaInput>;
export type ContactEmailTemplateMutation = z.infer<typeof ContactEmailTemplateMutationSchema>;
export {};
