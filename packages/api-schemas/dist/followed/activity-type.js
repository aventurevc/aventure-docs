// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const FollowedActivityTypeSchemaKnownMembers = z.enum(["FUNDRAISE", "ACQUISITION", "SOCIAL"]);
/**
 * Event type of a followed-company activity row: a funding round, an acquisition, or a social post.
 *
 * @openapiSchema FollowedActivityType
 * @contractShape followed.activity-type
 * @contractRole canonical
 */
export const FollowedActivityTypeSchema = Object.assign(z.union([FollowedActivityTypeSchemaKnownMembers, z.string()]), { enum: FollowedActivityTypeSchemaKnownMembers.enum });
