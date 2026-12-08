// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Current state of automatic prepaid credit purchases.
 *
 * @openapiSchema BillingAutoTopUpStatus
 * @contractShape billing.auto-top-up-status
 * @contractRole canonical
 */
export const BillingAutoTopUpStatusSchema = z.enum([
    "OFF",
    "READY",
    "PROCESSING",
    "MONTHLY_LIMIT_REACHED",
    "PAYMENT_METHOD_REQUIRED",
    "PAYMENT_DECLINED",
    "AUTHENTICATION_REQUIRED",
    "UNAVAILABLE",
]);
