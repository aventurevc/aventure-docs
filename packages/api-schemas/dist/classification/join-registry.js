// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ClassificationJoinRegistrySchemaKnownMembers = z.enum(["editorial", "standardized"]);
/**
 * Which kind of entity classification an id belongs to, editorial or standardized; needed on paths where the two kinds can share the same id number.
 *
 * @openapiSchema ClassificationJoinRegistry
 * @contractShape classification.join-registry
 * @contractRole canonical
 */
export const ClassificationJoinRegistrySchema = Object.assign(z.union([ClassificationJoinRegistrySchemaKnownMembers, z.string()]), { enum: ClassificationJoinRegistrySchemaKnownMembers.enum });
