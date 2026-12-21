// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRelationshipStatusSchemaKnownMembers = z.enum(["ACTIVE", "EXITED", "ARCHIVED"]);
/**
 * Lifecycle status of a managed portfolio company.
 *
 * @openapiSchema TeamRelationshipStatus
 * @contractShape team.relationship-status
 * @contractRole canonical
 */
export const TeamRelationshipStatusSchema = Object.assign(z.union([TeamRelationshipStatusSchemaKnownMembers, z.string()]), { enum: TeamRelationshipStatusSchemaKnownMembers.enum });
/**
 * @deprecated Use TeamRelationshipStatusSchema instead.
 * @openapiSchema TeamRelationshipStatus
 * @contractShape team.relationship-status
 * @contractRole projection
 */
export { TeamRelationshipStatusSchema as PortfolioCompanyStatusSchema, };
