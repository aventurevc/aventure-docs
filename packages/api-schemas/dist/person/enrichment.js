// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AddressSchema } from "../address/address.js";
import { EntityUrlLinkSchema } from "../entity/url-link.js";
const PersonEnrichmentSchemaDefinition = z.object({
    /** Addresses associated with the person */
    address: z.array(AddressSchema),
    /** External and social URL links associated with the person */
    urlLink: z.array(EntityUrlLinkSchema),
});
/**
 * Supplemental person data — addresses and URL links
 *
 * @openapiSchema PersonEnrichment
 * @contractShape person.enrichment
 * @contractRole canonical
 */
export const PersonEnrichmentSchema = PersonEnrichmentSchemaDefinition;
