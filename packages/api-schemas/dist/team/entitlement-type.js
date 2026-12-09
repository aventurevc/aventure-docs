// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamEntitlementTypeSchemaKnownMembers = z.enum(["AVENTURE_BRANDING_OPT_OUT"]);
/**
 * A team option that only some plans include.
 *
 * @openapiSchema TeamEntitlementType
 * @contractShape team.entitlement-type
 * @contractRole canonical
 */
export const TeamEntitlementTypeSchema = Object.assign(z.union([TeamEntitlementTypeSchemaKnownMembers, z.string()]), { enum: TeamEntitlementTypeSchemaKnownMembers.enum });
