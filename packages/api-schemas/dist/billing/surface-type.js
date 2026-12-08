// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingSurfaceTypeSchemaKnownMembers = z.enum([
    "HOMEPAGE",
    "PRICING_PAGE",
    "ONBOARDING_TRIAL",
    "SETTINGS_PICKER",
    "DATA_ROOMS",
    "MCP_CLI",
    "LANDING_PAGE",
    "APPLE_APP",
]);
/**
 * Product surface where a sellable billing plan variant is displayed.
 *
 * @openapiSchema BillingSurfaceType
 * @endpoint GET /v1/billing/plans
 * @usedBySchema BillingCatalogPlanSchema
 * @contractShape billing.surface-type
 * @contractRole canonical
 */
export const BillingSurfaceTypeSchema = Object.assign(z.union([BillingSurfaceTypeSchemaKnownMembers, z.string()]), { enum: BillingSurfaceTypeSchemaKnownMembers.enum });
//# sourceMappingURL=surface-type.js.map