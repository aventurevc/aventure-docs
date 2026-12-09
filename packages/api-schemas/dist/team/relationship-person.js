// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRelationshipPersonSchemaDefinition = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    email: z.string(),
    id: z.uuid(),
    isPrimary: z.boolean(),
    latestEmailStatus: z.string().nullish(),
    name: z.string(),
    personEntityId: z.uuid().nullish(),
    relationshipId: z.uuid(),
    roleTitle: z.string().nullish(),
    updatedAt: z.iso.datetime({ offset: true }),
    userId: z.uuid().nullish(),
});
/**
 * @openapiSchema TeamRelationshipPerson
 * @contractShape team.relationship-person
 * @contractRole canonical
 */
export const TeamRelationshipPersonSchema = TeamRelationshipPersonSchemaDefinition;
