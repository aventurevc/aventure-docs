import { z } from "zod/v4";
/**
 * Sender and recipient email addresses recorded at provider acceptance.
 *
 * @openapiSchema ContactEmailAddresses
 * @contractShape contact.email-addresses
 * @contractRole canonical
 */
export declare const ContactEmailAddressesSchema: z.ZodObject<{
    recipient: z.ZodString;
    sender: z.ZodString;
}, z.core.$strip>;
export interface ContactEmailAddressesSchemaInput extends z.input<typeof ContactEmailAddressesSchema> {
}
export type ContactEmailAddresses = z.infer<typeof ContactEmailAddressesSchema>;
