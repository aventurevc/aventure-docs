import { z } from "zod/v4";
declare const BillingAdditionalUsageSchemaDefinition: z.ZodObject<{
    assistantPurchaseEnabled: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    autoTopUpAmountCents: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    autoTopUpEnabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    autoTopUpStatus: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        AUTHENTICATION_REQUIRED: "AUTHENTICATION_REQUIRED";
        MONTHLY_LIMIT_REACHED: "MONTHLY_LIMIT_REACHED";
        OFF: "OFF";
        PAYMENT_DECLINED: "PAYMENT_DECLINED";
        PAYMENT_METHOD_REQUIRED: "PAYMENT_METHOD_REQUIRED";
        PROCESSING: "PROCESSING";
        READY: "READY";
        UNAVAILABLE: "UNAVAILABLE";
    }>, z.ZodString]> & {
        enum: {
            AUTHENTICATION_REQUIRED: "AUTHENTICATION_REQUIRED";
            MONTHLY_LIMIT_REACHED: "MONTHLY_LIMIT_REACHED";
            OFF: "OFF";
            PAYMENT_DECLINED: "PAYMENT_DECLINED";
            PAYMENT_METHOD_REQUIRED: "PAYMENT_METHOD_REQUIRED";
            PROCESSING: "PROCESSING";
            READY: "READY";
            UNAVAILABLE: "UNAVAILABLE";
        };
    }>>;
    autoTopUpThresholdCents: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    availableCreditCents: z.ZodNumber;
    blocked: z.ZodBoolean;
    customInvoiceIncrementAllowed: z.ZodOptional<z.ZodBoolean>;
    enabled: z.ZodBoolean;
    freeQuota: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        dailyLimit: z.ZodInt;
        monthToDate: z.ZodType<{
            company: number;
            person: number;
            search: number;
            total: number;
        }, import("./additional-usage-free-units.ts").BillingAdditionalUsageFreeUnitsSchemaInput, z.core.$ZodTypeInternals<{
            company: number;
            person: number;
            search: number;
            total: number;
        }, import("./additional-usage-free-units.ts").BillingAdditionalUsageFreeUnitsSchemaInput>>;
        remaining: z.ZodInt;
        resetAt: z.ZodISODateTime;
        today: z.ZodType<{
            company: number;
            person: number;
            search: number;
            total: number;
        }, import("./additional-usage-free-units.ts").BillingAdditionalUsageFreeUnitsSchemaInput, z.core.$ZodTypeInternals<{
            company: number;
            person: number;
            search: number;
            total: number;
        }, import("./additional-usage-free-units.ts").BillingAdditionalUsageFreeUnitsSchemaInput>>;
    }, z.core.$strip>>>;
    funding: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        PREPAID_CREDIT: "PREPAID_CREDIT";
        USAGE_INVOICE: "USAGE_INVOICE";
    }>>>;
    invoiceIncrementCents: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    meter: z.ZodArray<z.ZodType<{
        amountCents: number;
        quantity: number;
        type: string;
    }, import("./additional-usage-meter.ts").BillingAdditionalUsageMeterSchemaInput, z.core.$ZodTypeInternals<{
        amountCents: number;
        quantity: number;
        type: string;
    }, import("./additional-usage-meter.ts").BillingAdditionalUsageMeterSchemaInput>>>;
    priceSchedule: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        applicable: z.ZodType<{
            meter: {
                type: string;
                unitAmount: number;
            }[];
        }, import("./additional-usage-price-terms.ts").BillingAdditionalUsagePriceTermsSchemaInput, z.core.$ZodTypeInternals<{
            meter: {
                type: string;
                unitAmount: number;
            }[];
        }, import("./additional-usage-price-terms.ts").BillingAdditionalUsagePriceTermsSchemaInput>>;
    }, z.core.$strip>>>;
    resetAt: z.ZodISODateTime;
    spendCapCents: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    spendLimitUsedCents: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    spentCents: z.ZodNumber;
    termsRevision: z.ZodOptional<z.ZodString>;
    unbilledCents: z.ZodNumber;
}, z.core.$strip>;
type BillingAdditionalUsageDefinition = z.infer<typeof BillingAdditionalUsageSchemaDefinition>;
export interface BillingAdditionalUsageSchemaInput extends z.input<typeof BillingAdditionalUsageSchemaDefinition> {
}
/**
 * Settings for paying for eligible usage beyond included allowances, plus spending this UTC month, prepaid credit, and unbilled usage.
 *
 * @openapiSchema BillingAdditionalUsage
 * @contractShape billing.additional-usage
 * @contractRole canonical
 */
export declare const BillingAdditionalUsageSchema: z.ZodType<BillingAdditionalUsageDefinition, BillingAdditionalUsageSchemaInput>;
export type BillingAdditionalUsage = z.infer<typeof BillingAdditionalUsageSchema>;
export {};
