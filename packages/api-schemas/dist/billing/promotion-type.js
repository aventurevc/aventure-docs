// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingPromotionTypeSchemaKnownMembers = z.enum([
    "VERIFIED_PHONE",
    "CLAUDE_CODE",
    "AI_ASSISTANT",
]);
/**
 * Promotional credit incentive type.
 *
 * @openapiSchema BillingPromotionType
 * @contractShape billing.promotion-type
 * @contractRole canonical
 */
export const BillingPromotionTypeSchema = Object.assign(z.union([BillingPromotionTypeSchemaKnownMembers, z.string()]), { enum: BillingPromotionTypeSchemaKnownMembers.enum });
