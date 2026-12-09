// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRelationshipStageSchemaKnownMembers = z.enum(["CURRENT", "PROSPECTIVE", "BOTH"]);
/**
 * Relationship stage of a team with its primary workspace relationships.
 *
 * @openapiSchema TeamRelationshipStage
 * @contractShape team.relationship-stage
 * @contractRole canonical
 */
export const TeamRelationshipStageSchema = Object.assign(z.union([TeamRelationshipStageSchemaKnownMembers, z.string()]), { enum: TeamRelationshipStageSchemaKnownMembers.enum });
