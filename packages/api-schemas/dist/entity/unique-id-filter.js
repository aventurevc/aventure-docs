// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityUniqueIdFilterSchemaDefinition = z.object({
    /** Exact identifier in that namespace; omitted matches any recorded value. */
    identifier: z.string().max(255).nullish(),
    /** Public identifier type token, for example secCik, ein, or ticker. */
    idType: z.string(),
});
/**
 * Public-registry identifier predicate: entities holding an identifier in this namespace, or this exact identifier when identifier is supplied. Private namespaces are refused.
 *
 * @openapiSchema EntityUniqueIdFilter
 * @contractShape entity.unique-id-filter
 * @contractRole canonical
 */
export const EntityUniqueIdFilterSchema = EntityUniqueIdFilterSchemaDefinition;
