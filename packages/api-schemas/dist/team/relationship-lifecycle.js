// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRelationshipLifecycleSchemaKnownMembers = z.enum([
    "PROSPECTIVE",
    "CURRENT",
    "EXITED",
    "ARCHIVED",
]);
/**
 * Lifecycle state of one workspace relationship.
 *
 * @openapiSchema TeamRelationshipLifecycle
 * @contractShape team.relationship-lifecycle
 * @contractRole canonical
 */
export const TeamRelationshipLifecycleSchema = Object.assign(z.union([TeamRelationshipLifecycleSchemaKnownMembers, z.string()]), { enum: TeamRelationshipLifecycleSchemaKnownMembers.enum });
