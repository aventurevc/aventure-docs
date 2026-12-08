// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const UniqueIdListingStandingSchemaKnownMembers = z.enum(["listed", "suspended", "delisted"]);
/**
 * Source-reported standing of a ticker assignment, not the entity's operating or ownership state.
 *
 * @openapiSchema UniqueIdListingStanding
 * @contractShape unique.id-listing-standing
 * @contractRole canonical
 */
export const UniqueIdListingStandingSchema = Object.assign(z.union([UniqueIdListingStandingSchemaKnownMembers, z.string()]), { enum: UniqueIdListingStandingSchemaKnownMembers.enum });
