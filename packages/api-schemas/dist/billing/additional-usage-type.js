// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingAdditionalUsageTypeSchemaKnownMembers = z.enum([
    "ENTITY_VIEW",
    "ENTITY_BRAND",
    "PERSON_VIEW",
    "COMPANY",
    "PERSON",
    "WEB_SEARCH",
    "AI_CREDIT",
]);
/**
 * One metered allowance an eligible account may fund past its included cap.
 *
 * @openapiSchema BillingAdditionalUsageType
 * @contractShape billing.additional-usage-type
 * @contractRole canonical
 */
export const BillingAdditionalUsageTypeSchema = Object.assign(z.union([BillingAdditionalUsageTypeSchemaKnownMembers, z.string()]), { enum: BillingAdditionalUsageTypeSchemaKnownMembers.enum });
