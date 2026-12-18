// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactOutreachWindowSchemaDefinition = z.object({
    /** Inclusive start of the period window in UTC. */
    from: z.iso.datetime({ offset: true }),
    /** Exclusive end of the period window in UTC. */
    until: z.iso.datetime({ offset: true }),
});
/**
 * Half-open UTC interval [from, until) bounding a sent-email calendar period.
 *
 * @openapiSchema ContactOutreachWindow
 * @contractShape contact.outreach-window
 * @contractRole canonical
 */
export const ContactOutreachWindowSchema = ContactOutreachWindowSchemaDefinition;
