import { z } from "zod/v4";
declare const BillingSubscriptionSchemaDefinition: z.ZodObject<{
    additionalUsage: z.ZodType<{
        assistantPurchaseEnabled?: boolean | undefined;
        autoTopUpAmountCents?: number | null | undefined;
        autoTopUpEnabled?: boolean | null | undefined;
        autoTopUpStatus?: string | null | undefined;
        autoTopUpThresholdCents?: number | null | undefined;
        availableCreditCents: number;
        blocked: boolean;
        customInvoiceIncrementAllowed?: boolean | undefined;
        enabled: boolean;
        freeQuota?: {
            dailyLimit: number;
            monthToDate: {
                company: number;
                person: number;
                search: number;
                total: number;
            };
            remaining: number;
            resetAt: string;
            today: {
                company: number;
                person: number;
                search: number;
                total: number;
            };
        } | null | undefined;
        funding?: "PREPAID_CREDIT" | "USAGE_INVOICE" | null | undefined;
        invoiceIncrementCents?: number | null | undefined;
        meter: {
            amountCents: number;
            quantity: number;
            type: string;
        }[];
        priceSchedule?: {
            applicable: {
                meter: {
                    type: string;
                    unitAmount: number;
                }[];
            };
        } | null | undefined;
        resetAt: string;
        spendCapCents?: number | null | undefined;
        spendLimitUsedCents?: number | null | undefined;
        spentCents: number;
        termsRevision?: string | undefined;
        unbilledCents: number;
    }, import("./additional-usage.ts").BillingAdditionalUsageSchemaInput, z.core.$ZodTypeInternals<{
        assistantPurchaseEnabled?: boolean | undefined;
        autoTopUpAmountCents?: number | null | undefined;
        autoTopUpEnabled?: boolean | null | undefined;
        autoTopUpStatus?: string | null | undefined;
        autoTopUpThresholdCents?: number | null | undefined;
        availableCreditCents: number;
        blocked: boolean;
        customInvoiceIncrementAllowed?: boolean | undefined;
        enabled: boolean;
        freeQuota?: {
            dailyLimit: number;
            monthToDate: {
                company: number;
                person: number;
                search: number;
                total: number;
            };
            remaining: number;
            resetAt: string;
            today: {
                company: number;
                person: number;
                search: number;
                total: number;
            };
        } | null | undefined;
        funding?: "PREPAID_CREDIT" | "USAGE_INVOICE" | null | undefined;
        invoiceIncrementCents?: number | null | undefined;
        meter: {
            amountCents: number;
            quantity: number;
            type: string;
        }[];
        priceSchedule?: {
            applicable: {
                meter: {
                    type: string;
                    unitAmount: number;
                }[];
            };
        } | null | undefined;
        resetAt: string;
        spendCapCents?: number | null | undefined;
        spendLimitUsedCents?: number | null | undefined;
        spentCents: number;
        termsRevision?: string | undefined;
        unbilledCents: number;
    }, import("./additional-usage.ts").BillingAdditionalUsageSchemaInput>>;
    allowance: z.ZodType<{
        company: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        entityBrand: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        entityView: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        newCompany: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        newPerson: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        person: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        personView: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        search?: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        } | null | undefined;
        update: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        updatePerson: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        webSearch: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
    }, import("../research/allowance-usage.ts").ResearchAllowanceUsageSchemaInput, z.core.$ZodTypeInternals<{
        company: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        entityBrand: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        entityView: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        newCompany: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        newPerson: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        person: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        personView: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        search?: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        } | null | undefined;
        update: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        updatePerson: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
        webSearch: {
            access?: string | null | undefined;
            limit?: number | null | undefined;
            remaining?: number | null | undefined;
            resetAt: string;
            used: number;
        };
    }, import("../research/allowance-usage.ts").ResearchAllowanceUsageSchemaInput>>;
    appStoreCreditPurchasable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    cancelAtPeriodEnd: z.ZodBoolean;
    creditPurchasable: z.ZodBoolean;
    entitled: z.ZodBoolean;
    originalStart: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    pendingChangeRevision: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    pendingPlan: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        PLUS_MONTHLY: "PLUS_MONTHLY";
        PLUS_YEARLY: "PLUS_YEARLY";
        PRO_MONTHLY: "PRO_MONTHLY";
        PRO_YEARLY: "PRO_YEARLY";
        PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
        STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
        UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
    }>, z.ZodString]> & {
        enum: {
            PLUS_MONTHLY: "PLUS_MONTHLY";
            PLUS_YEARLY: "PLUS_YEARLY";
            PRO_MONTHLY: "PRO_MONTHLY";
            PRO_YEARLY: "PRO_YEARLY";
            PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
            STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
            UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
        };
    }>>;
    pendingPlanAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    plan: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        PLUS_MONTHLY: "PLUS_MONTHLY";
        PLUS_YEARLY: "PLUS_YEARLY";
        PRO_MONTHLY: "PRO_MONTHLY";
        PRO_YEARLY: "PRO_YEARLY";
        PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
        STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
        UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
    }>, z.ZodString]> & {
        enum: {
            PLUS_MONTHLY: "PLUS_MONTHLY";
            PLUS_YEARLY: "PLUS_YEARLY";
            PRO_MONTHLY: "PRO_MONTHLY";
            PRO_YEARLY: "PRO_YEARLY";
            PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
            STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
            UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
        };
    }>>;
    portalAvailable: z.ZodOptional<z.ZodBoolean>;
    provider: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        APP_STORE: "APP_STORE";
        STRIPE: "STRIPE";
    }>>>;
    recurringPrice: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        cadence: z.ZodString;
        currency: z.ZodString;
        unitAmount: z.ZodNumber;
    }, z.core.$strip>>>;
    seatCount: z.ZodOptional<z.ZodInt>;
    status: z.ZodEnum<{
        ACTIVE: "ACTIVE";
        CANCELED: "CANCELED";
        INCOMPLETE: "INCOMPLETE";
        INCOMPLETE_EXPIRED: "INCOMPLETE_EXPIRED";
        NONE: "NONE";
        PAST_DUE: "PAST_DUE";
        PAUSED: "PAUSED";
        TRIALING: "TRIALING";
        UNPAID: "UNPAID";
    }>;
    subscriptionRevision: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    tier: z.ZodUnion<readonly [z.ZodEnum<{
        ESSENTIAL: "ESSENTIAL";
        PLUS: "PLUS";
        PRO: "PRO";
        STARTUPS: "STARTUPS";
        UNLIMITED: "UNLIMITED";
    }>, z.ZodString]> & {
        enum: {
            ESSENTIAL: "ESSENTIAL";
            PLUS: "PLUS";
            PRO: "PRO";
            STARTUPS: "STARTUPS";
            UNLIMITED: "UNLIMITED";
        };
    };
}, z.core.$strip>;
type BillingSubscriptionDefinition = z.infer<typeof BillingSubscriptionSchemaDefinition>;
export interface BillingSubscriptionSchemaInput extends z.input<typeof BillingSubscriptionSchemaDefinition> {
}
/**
 * Current plan (Free, Startups, AI Plus, Pro, or Unlimited), subscription status, and allowance usage.
 *
 * @openapiSchema BillingSubscription
 * @contractShape billing.subscription
 * @contractRole canonical
 */
export declare const BillingSubscriptionSchema: z.ZodType<BillingSubscriptionDefinition, BillingSubscriptionSchemaInput>;
export type BillingSubscription = z.infer<typeof BillingSubscriptionSchema>;
export {};
