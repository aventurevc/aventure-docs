// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamContactSourceTypeSchema } from "./contact-source-type.js";
const TeamContactSchemaDefinition = z.object({
    /** Lowercase email address that identifies the contact */
    email: z.string(),
    /** Best name among every record of the address the caller may see, matching the typed text or not: the name of the first kind that holds one in the order MEMBER, NDA_SIGNER, SUBMITTER, VIEWER, then the most recently recorded, then alphabetical. Absent when no such record gave a name */
    name: z.string().nullish(),
    /** Every kind of source holding a record of the address the caller may see, in the order MEMBER, NDA_SIGNER, SUBMITTER, VIEWER. A contact is listed when any of those records has an address or its own name that starts with the typed text */
    sourceType: z.array(TeamContactSourceTypeSchema),
});
/**
 * A person the workspace already knows by email address, from its link visitors, NDA signers, file request submitters, and active members
 *
 * @openapiSchema TeamContact
 * @contractShape team.contact
 * @contractRole canonical
 */
export const TeamContactSchema = TeamContactSchemaDefinition;
