// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const RelationshipDirectionSchemaKnownMembers = z.enum([
    "symmetric",
    "typeOriented",
    "directional",
]);
/**
 * How entities relationships create interprets sourceEntityId and targetEntityId.
 *
 * @openapiSchema RelationshipDirection
 * @contractShape relationship.direction
 * @contractRole canonical
 */
export const RelationshipDirectionSchema = Object.assign(z.union([RelationshipDirectionSchemaKnownMembers, z.string()]), { enum: RelationshipDirectionSchemaKnownMembers.enum });
