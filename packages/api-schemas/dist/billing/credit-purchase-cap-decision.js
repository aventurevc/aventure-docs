// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * KEEP_CAP preserves the current monthly usage cap, SET_CAP sets spendCapCents, and NO_CAP clears it. One-time purchases are outside the limit.
 *
 * @openapiSchema BillingCreditPurchaseCapDecision
 * @endpoint POST /v1/billing/credit-purchases
 * @usedBySchema BillingCreditPurchaseMutationSchema
 * @contractShape billing.credit-purchase-cap-decision
 * @contractRole canonical
 */
export const BillingCreditPurchaseCapDecisionSchema = z.enum(["KEEP_CAP", "SET_CAP", "NO_CAP"]);
//# sourceMappingURL=credit-purchase-cap-decision.js.map