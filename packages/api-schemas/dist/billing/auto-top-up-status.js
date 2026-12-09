// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingAutoTopUpStatusSchemaKnownMembers = z.enum([
    "OFF",
    "READY",
    "PROCESSING",
    "MONTHLY_LIMIT_REACHED",
    "PAYMENT_METHOD_REQUIRED",
    "PAYMENT_DECLINED",
    "AUTHENTICATION_REQUIRED",
    "UNAVAILABLE",
]);
/**
 * Current state of automatic prepaid credit purchases.
 *
 * @openapiSchema BillingAutoTopUpStatus
 * @contractShape billing.auto-top-up-status
 * @contractRole canonical
 */
export const BillingAutoTopUpStatusSchema = Object.assign(z.union([BillingAutoTopUpStatusSchemaKnownMembers, z.string()]), { enum: BillingAutoTopUpStatusSchemaKnownMembers.enum });
