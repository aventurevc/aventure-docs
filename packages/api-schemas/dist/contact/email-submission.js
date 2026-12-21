// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEmailSubmissionSchemaDefinition = z.object({
    intentId: z.uuid(),
    outcome: z.enum(["ACCEPTED", "REFUSED", "UNKNOWN"]),
});
/**
 * @openapiSchema ContactEmailSubmission
 * @contractShape contact.email-submission
 * @contractRole canonical
 */
export const ContactEmailSubmissionSchema = ContactEmailSubmissionSchemaDefinition;
