// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEmailAddressesSchema } from "./email-addresses.js";
const ContactOutreachReceiptSchemaDefinition = z.object({
    /** UTC timestamp when the email provider accepted the submission. */
    acceptedAt: z.iso.datetime({ offset: true }),
    /** Sender and recipient email addresses when eligible for display. */
    addresses: ContactEmailAddressesSchema.nullish(),
    /** Immutable submission intent UUID. */
    intentId: z.uuid(),
    /** Recipient person UUID when public and not opted out. */
    personId: z.uuid().nullish(),
    /** Recipient display name when public and not opted out. */
    personName: z.string().nullish(),
    /** Recipient profile slug when public and not opted out. */
    personSlug: z.string().nullish(),
});
/**
 * One accepted personal email receipt. Person details and addresses are omitted when the recipient or mailbox is no longer eligible for display.
 *
 * @openapiSchema ContactOutreachReceipt
 * @contractShape contact.outreach-receipt
 * @contractRole canonical
 */
export const ContactOutreachReceiptSchema = ContactOutreachReceiptSchemaDefinition;
