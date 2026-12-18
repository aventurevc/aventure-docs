import { z } from "zod/v4";
declare const ContactOutreachReceiptSchemaDefinition: z.ZodObject<{
    acceptedAt: z.ZodISODateTime;
    addresses: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        recipient: z.ZodString;
        sender: z.ZodString;
    }, z.core.$strip>>>;
    intentId: z.ZodUUID;
    personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    personName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    personSlug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type ContactOutreachReceiptDefinition = z.infer<typeof ContactOutreachReceiptSchemaDefinition>;
export interface ContactOutreachReceiptSchemaInput extends z.input<typeof ContactOutreachReceiptSchemaDefinition> {
}
/**
 * One accepted personal email receipt. Person details and addresses are omitted when the recipient or mailbox is no longer eligible for display.
 *
 * @openapiSchema ContactOutreachReceipt
 * @contractShape contact.outreach-receipt
 * @contractRole canonical
 */
export declare const ContactOutreachReceiptSchema: z.ZodType<ContactOutreachReceiptDefinition, ContactOutreachReceiptSchemaInput>;
export type ContactOutreachReceipt = z.infer<typeof ContactOutreachReceiptSchema>;
export {};
