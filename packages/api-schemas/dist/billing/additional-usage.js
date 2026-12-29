// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingAdditionalUsageFreeQuotaSchema } from "./additional-usage-free-quota.js";
import { BillingAdditionalUsageFundingTypeSchema } from "./additional-usage-funding-type.js";
import { BillingAdditionalUsageMeterSchema } from "./additional-usage-meter.js";
import { BillingAdditionalUsagePriceScheduleSchema } from "./additional-usage-price-schedule.js";
import { BillingAutoTopUpStatusSchema } from "./auto-top-up-status.js";
const BillingAdditionalUsageSchemaDefinition = z.object({
    /** Whether assistants may request billing changes with an exact user authorization quote. Defaults to false; only a verified first-party user session may change it. This permission neither enables usage nor buys credit. */
    assistantPurchaseEnabled: z.boolean().default(false).optional(),
    /** Selected automatic purchase amount, in USD cents. */
    autoTopUpAmountCents: z.number().int().nullish(),
    /** Whether the account has a current automatic top-up authorization. */
    autoTopUpEnabled: z.boolean().nullish(),
    autoTopUpStatus: BillingAutoTopUpStatusSchema.nullish(),
    /** Spendable balance below which a debit can trigger a top-up, in USD cents. */
    autoTopUpThresholdCents: z.number().int().nullish(),
    /** Spendable prepaid credit after pending usage and invoice-line rounding reserves, in cents. */
    availableCreditCents: z.number(),
    /** True while a failed threshold invoice blocks Pay as You Go Usage; paying it in Billing Portal clears the block. */
    blocked: z.boolean(),
    /** Whether this account may choose a custom invoiceIncrementCents value beyond the default. */
    customInvoiceIncrementAllowed: z.boolean().optional(),
    /** Whether eligible usage beyond included allowances can be charged. */
    enabled: z.boolean(),
    /** Free units granted to eligible API usage, separate from included allowances and priced usage. */
    freeQuota: BillingAdditionalUsageFreeQuotaSchema.nullish(),
    funding: BillingAdditionalUsageFundingTypeSchema.nullish(),
    /** USAGE_INVOICE bills an invoice once unbilled usage reaches this many cents; the invoice can exceed it by the usage recorded while it was being created. */
    invoiceIncrementCents: z.number().int().nullish(),
    meter: z.array(BillingAdditionalUsageMeterSchema),
    /** The signed-in account's own unit rates on its subscription read. */
    priceSchedule: BillingAdditionalUsagePriceScheduleSchema.nullish(),
    /** When spentCents returns to zero: the next UTC month. */
    resetAt: z.iso.datetime({ offset: true }),
    /** Optional monthly usage spend cap in cents for either funding type. Null means no configured monthly cap. One-time purchases are outside the limit; automatic purchases count toward it. */
    spendCapCents: z.number().int().nullish(),
    /** Usage and automatic purchases counted against this UTC month's limit, in exact cents. */
    spendLimitUsedCents: z.number().nullish(),
    /** Pay as You Go Usage priced this UTC month, in cents. */
    spentCents: z.number(),
    /** Opaque revision of the terms a user reviews: these settings, the standing automatic top-up approval, and the Pay as You Go Usage prices. Send it as expectedTermsRevision, with the plan catalog's additionalUsagePriceRevision as expectedPriceRevision, when saving reviewed terms. Spend, balance, status, and reset time never change it. Always present; optional so older readers accept responses without it. */
    termsRevision: z.string().optional(),
    /** Priced usage not yet paid by credit or placed on an invoice, in cents; the next threshold or period invoice bills it. */
    unbilledCents: z.number(),
});
/**
 * Settings for paying for eligible usage beyond included allowances, plus spending this UTC month, prepaid credit, and unbilled usage.
 *
 * @openapiSchema BillingAdditionalUsage
 * @contractShape billing.additional-usage
 * @contractRole canonical
 */
export const BillingAdditionalUsageSchema = BillingAdditionalUsageSchemaDefinition;
