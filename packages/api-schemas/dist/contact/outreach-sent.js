// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactOutreachWindowSchema } from "./outreach-window.js";
const ContactOutreachSentSchemaDefinition = z.object({
    /** Accepted personal emails submitted during this window. */
    count: z.number().int(),
    /** Calendar period bucket. */
    period: z.enum(["TODAY", "YESTERDAY", "THIS_WEEK", "THIS_MONTH", "THIS_YEAR"]),
    /** Exact half-open UTC bounds evaluated for this period. */
    window: ContactOutreachWindowSchema,
});
/**
 * Accepted personal email count for one calendar period and its exact UTC window.
 *
 * @openapiSchema ContactOutreachSent
 * @contractShape contact.outreach-sent
 * @contractRole canonical
 */
export const ContactOutreachSentSchema = ContactOutreachSentSchemaDefinition;
