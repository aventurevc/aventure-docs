// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingTierTypeSchema } from "../billing/tier-type.js";
import { TeamEntitlementTypeSchema } from "./entitlement-type.js";
const TeamEntitlementSchemaDefinition = z.object({
    /** True when the owner's current plan includes this option, or plan checks are off for this deployment */
    included: z.boolean(),
    type: TeamEntitlementTypeSchema,
    /** Display name of upgradeTier, such as AI Pro; null when upgradeTier is null */
    upgradeDisplayName: z.string().nullish(),
    /** Lowest tier sold through Checkout that includes this option; null when included is true or no sold tier includes it */
    upgradeTier: BillingTierTypeSchema.nullish(),
});
/**
 * One plan-gated team option and whether the owner's current plan includes it.
 *
 * @openapiSchema TeamEntitlement
 * @contractShape team.entitlement
 * @contractRole canonical
 */
export const TeamEntitlementSchema = TeamEntitlementSchemaDefinition;
