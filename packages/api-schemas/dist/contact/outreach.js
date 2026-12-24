// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactOutreachEntitySchema } from "./outreach-entity.js";
import { ContactOutreachPersonSchema } from "./outreach-person.js";
import { ContactOutreachReceiptSchema } from "./outreach-receipt.js";
import { ContactOutreachSentSchema } from "./outreach-sent.js";
const ContactOutreachSchemaDefinition = z.object({
    /** Per-entity latest outreach timestamps across currently associated public contacts. */
    entity: z.array(ContactOutreachEntitySchema),
    /** Opaque marker for the next receipt page. Send it unchanged as cursor, with the same filters. */
    nextCursor: z.string().nullish(),
    /** Per-person manual contact and accepted-email timestamps. */
    person: z.array(ContactOutreachPersonSchema),
    /** Keyset-ordered accepted personal email receipts for the selected filter. */
    receipt: z.array(ContactOutreachReceiptSchema),
    /** Accepted personal email counts across standard calendar periods. */
    summary: z.array(ContactOutreachSentSchema),
});
/**
 * Caller-scoped outreach activity: per-person and per-entity contact timestamps, sent-email counts across calendar periods, and keyset-paged accepted email receipts.
 *
 * @openapiSchema ContactOutreach
 * @contractShape contact.outreach
 * @contractRole canonical
 */
export const ContactOutreachSchema = ContactOutreachSchemaDefinition;
