// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingPlanTypeSchemaKnownMembers = z.enum([
    "PLUS_MONTHLY",
    "PLUS_YEARLY",
    "PRO_MONTHLY",
    "PRO_YEARLY",
    "PRO_YEARLY_PROMOTION",
    "STARTUPS_MONTHLY",
    "UNLIMITED_MONTHLY",
]);
/**
 * Canonical paid billing plan code offered by aVenture.
 *
 * @openapiSchema BillingPlanType
 * @contractShape billing.plan-type
 * @contractRole canonical
 */
export const BillingPlanTypeSchema = Object.assign(z.union([BillingPlanTypeSchemaKnownMembers, z.string()]), { enum: BillingPlanTypeSchemaKnownMembers.enum });
