// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * ONBOARDING_TRIAL is the trial offered once during web onboarding; the billing catalog sets its length. THREE_MONTH_INTRO applies the catalog's checkout-only multi-month introductory rate in place of a free trial on a first purchase.
 *
 * @openapiSchema BillingCheckoutOffer
 * @contractShape billing.checkout-offer
 * @contractRole canonical
 */
export const BillingCheckoutOfferSchema = z.enum(["ONBOARDING_TRIAL", "THREE_MONTH_INTRO"]);
