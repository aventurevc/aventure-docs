// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AccountPersonSchemaDefinition = z.object({
    /** The person's picture path, absent when none is recorded. */
    imagePath: z.string().nullish(),
    /** The person's full name, absent when the record is unavailable. */
    name: z.string().nullish(),
    /** The surviving person record, after any merges. */
    personId: z.uuid(),
    /** The record's public profile path, absent when unavailable. */
    publicPath: z.string().nullish(),
    /** When the account last linked this record after proving a verified email on it. */
    verifiedAt: z.iso.datetime({ offset: true }).nullish(),
});
/**
 * The research person record linked to the caller's account. Name, public path, and image are read live and absent when the record is unavailable.
 *
 * @openapiSchema AccountPerson
 * @contractShape account.person
 * @contractRole canonical
 */
export const AccountPersonSchema = AccountPersonSchemaDefinition;
