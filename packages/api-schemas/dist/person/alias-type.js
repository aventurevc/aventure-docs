// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PersonAliasTypeSchemaKnownMembers = z.enum(["maidenName", "formerName", "stageName"]);
/**
 * Alias types for person NameAlias
 *
 * @openapiSchema PersonAliasType
 * @contractShape person.alias-type
 * @contractRole canonical
 */
export const PersonAliasTypeSchema = Object.assign(z.union([PersonAliasTypeSchemaKnownMembers, z.string()]), { enum: PersonAliasTypeSchemaKnownMembers.enum });
