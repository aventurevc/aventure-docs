// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityAliasTypeSchemaKnownMembers = z.enum([
    "alternativeDba",
    "relatedLegal",
    "formerName",
    "productBrand",
    "abbreviation",
    "registeredOtherName",
]);
/**
 * Kind of an entity alias. alternativeDba is a trade or DBA name, relatedLegal a related legal entity's name, formerName a former legal name, productBrand a fund or product family brand, abbreviation a short form of the name, and registeredOtherName another business name filed with a registry. Writes accept alternativeDba and relatedLegal; another kind is refused unless the record already holds it.
 *
 * @openapiSchema EntityAliasType
 * @contractShape entity.alias-type
 * @contractRole canonical
 */
export const EntityAliasTypeSchema = Object.assign(z.union([EntityAliasTypeSchemaKnownMembers, z.string()]), { enum: EntityAliasTypeSchemaKnownMembers.enum });
