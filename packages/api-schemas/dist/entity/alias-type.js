// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityAliasTypeSchemaKnownMembers = z.enum(["alternativeDba", "relatedLegal"]);
/**
 * Alias types for entity NameAlias
 *
 * @openapiSchema EntityAliasType
 * @contractShape entity.alias-type
 * @contractRole canonical
 */
export const EntityAliasTypeSchema = Object.assign(z.union([EntityAliasTypeSchemaKnownMembers, z.string()]), { enum: EntityAliasTypeSchemaKnownMembers.enum });
