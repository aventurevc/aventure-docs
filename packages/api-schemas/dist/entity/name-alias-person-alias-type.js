// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PersonAliasTypeSchema } from "../person/alias-type.js";
const EntityNameAliasPersonAliasTypeSchemaDefinition = z.object({
    /** Show this alias in public name displays. */
    displayable: z.boolean().nullish(),
    /** Alternate name text */
    name: z.string(),
    /** Alias type classification. On an entity alias, writes accept alternativeDba and relatedLegal; another entity kind is refused unless the record already holds it. */
    type: PersonAliasTypeSchema.nullish(),
});
/**
 * Alternate name used for search and display
 *
 * @openapiSchema EntityNameAliasPersonAliasType
 * @contractShape entity.name-alias-person-alias-type
 * @contractRole canonical
 */
export const EntityNameAliasPersonAliasTypeSchema = EntityNameAliasPersonAliasTypeSchemaDefinition;
