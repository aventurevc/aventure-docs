// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * How entities relationships create interprets sourceEntityId and targetEntityId.
 *
 * @openapiSchema RelationshipDirection
 * @contractShape relationship.direction
 * @contractRole canonical
 */
export const RelationshipDirectionSchema = z.enum(["symmetric", "typeOriented", "directional"]);
