// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactOutreachMutationSchemaDefinition = z.object({
    /** True to record a manual contact mark; false to clear an existing manual mark. */
    contacted: z.boolean().nullish(),
    /** 1 to 100 person UUIDs to mark or clear. */
    personId: z.array(z.uuid()).nullish(),
});
/**
 * Set or clear manual contacted status for 1 to 100 people without changing sent-email counts.
 *
 * @openapiSchema ContactOutreachMutation
 * @contractShape contact.outreach-mutation
 * @contractRole canonical
 */
export const ContactOutreachMutationSchema = ContactOutreachMutationSchemaDefinition;
