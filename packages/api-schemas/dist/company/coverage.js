// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const CompanyCoverageSchemaDefinition = z.object({
    /** Anything the data team should know about the company */
    note: z.string().max(2000).nullish(),
    /** Address to notify when the company is added; required without a signed-in account, otherwise omit to use the caller's account email */
    notificationEmail: z.email().nullish(),
    /** The company's website, as an http or https URL */
    url: z.string().regex(new RegExp("^[hH][tT][tT][pP][sS]?://\\S+$")).max(2048),
});
/**
 * Request to add a company aVenture does not cover yet; aVenture records it as a contact-form submission for manual review and never starts research from it.
 *
 * @openapiSchema CompanyCoverageRequest
 * @contractShape company.coverage
 * @contractRole canonical
 */
export const CompanyCoverageSchema = CompanyCoverageSchemaDefinition;
