// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityAliasTypeSchema } from "./alias-type.js";
/**
 * Alternate name used for search and display
 *
 * @openapiSchema EntityNameAliasEntityAliasType
 * @contractShape entity.name-alias-entity-alias-type
 * @contractRole canonical
 */
export const EntityNameAliasEntityAliasTypeSchema = z.object({
    /** Show this alias in public name displays. */
    displayable: z.boolean().nullish(),
    /** Alternate name text */
    name: z.string(),
    /** Alias type classification. On an entity alias, writes accept alternativeDba and relatedLegal; another entity kind is refused unless the record already holds it. */
    type: EntityAliasTypeSchema.nullish(),
});
