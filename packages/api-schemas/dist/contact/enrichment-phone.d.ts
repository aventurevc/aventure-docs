import { z } from "zod/v4";
declare const ContactEnrichmentPhoneSchemaDefinition: z.ZodObject<{
    dncStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    number: z.ZodString;
}, z.core.$strip>;
type ContactEnrichmentPhoneDefinition = z.infer<typeof ContactEnrichmentPhoneSchemaDefinition>;
export interface ContactEnrichmentPhoneSchemaInput extends z.input<typeof ContactEnrichmentPhoneSchemaDefinition> {
}
/**
 * One phone number returned by a contact-enrichment provider.
 *
 * @openapiSchema ContactEnrichmentPhone
 * @contractShape contact.enrichment-phone
 * @contractRole canonical
 */
export declare const ContactEnrichmentPhoneSchema: z.ZodType<ContactEnrichmentPhoneDefinition, ContactEnrichmentPhoneSchemaInput>;
export type ContactEnrichmentPhone = z.infer<typeof ContactEnrichmentPhoneSchema>;
export {};
