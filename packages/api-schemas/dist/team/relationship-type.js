// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRelationshipTypeSchemaKnownMembers = z.enum([
    "INVESTOR",
    "CLIENT",
    "VENDOR",
    "PORTFOLIO_COMPANY",
]);
/**
 * Primary relationship type that a team engages with in its workspace.
 *
 * @openapiSchema TeamRelationshipType
 * @contractShape team.relationship-type
 * @contractRole canonical
 */
export const TeamRelationshipTypeSchema = Object.assign(z.union([TeamRelationshipTypeSchemaKnownMembers, z.string()]), { enum: TeamRelationshipTypeSchemaKnownMembers.enum });
