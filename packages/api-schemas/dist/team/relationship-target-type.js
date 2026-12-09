// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRelationshipTargetTypeSchemaKnownMembers = z.enum(["ENTITY", "PERSON"]);
/**
 * Whether a workspace relationship targets an external entity or an individual person.
 *
 * @openapiSchema TeamRelationshipTargetType
 * @contractShape team.relationship-target-type
 * @contractRole canonical
 */
export const TeamRelationshipTargetTypeSchema = Object.assign(z.union([TeamRelationshipTargetTypeSchemaKnownMembers, z.string()]), { enum: TeamRelationshipTargetTypeSchemaKnownMembers.enum });
