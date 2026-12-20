import { z } from "zod/v4";
declare const ContactEnrichmentEligibilityBatchSchemaDefinition: z.ZodObject<{
    managedAllowance: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        access: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            ADDITIONAL_USAGE: "ADDITIONAL_USAGE";
            BILLING_BLOCKED: "BILLING_BLOCKED";
            EXHAUSTED: "EXHAUSTED";
            INCLUDED: "INCLUDED";
            PLAN_REQUIRED: "PLAN_REQUIRED";
        }>, z.ZodString]> & {
            enum: {
                ADDITIONAL_USAGE: "ADDITIONAL_USAGE";
                BILLING_BLOCKED: "BILLING_BLOCKED";
                EXHAUSTED: "EXHAUSTED";
                INCLUDED: "INCLUDED";
                PLAN_REQUIRED: "PLAN_REQUIRED";
            };
        }>>;
        limit: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        remaining: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        resetAt: z.ZodISODateTime;
        used: z.ZodInt;
    }, z.core.$strip>>>;
    person: z.ZodArray<z.ZodType<{
        personId: string;
        state: string;
        tregConfirmationRequired?: boolean | null | undefined;
    }, import("../person/contact-enrichment-eligibility.ts").PersonContactEnrichmentEligibilitySchemaInput, z.core.$ZodTypeInternals<{
        personId: string;
        state: string;
        tregConfirmationRequired?: boolean | null | undefined;
    }, import("../person/contact-enrichment-eligibility.ts").PersonContactEnrichmentEligibilitySchemaInput>>>;
    source: z.ZodArray<z.ZodType<{
        displayName: string;
        preset: string;
        ready: boolean;
        serverKey?: string | null | undefined;
        sourceType: string;
    }, import("./enrichment-source.ts").ContactEnrichmentSourceSchemaInput, z.core.$ZodTypeInternals<{
        displayName: string;
        preset: string;
        ready: boolean;
        serverKey?: string | null | undefined;
        sourceType: string;
    }, import("./enrichment-source.ts").ContactEnrichmentSourceSchemaInput>>>;
}, z.core.$strip>;
type ContactEnrichmentEligibilityBatchDefinition = z.infer<typeof ContactEnrichmentEligibilityBatchSchemaDefinition>;
export interface ContactEnrichmentEligibilityBatchSchemaInput extends z.input<typeof ContactEnrichmentEligibilityBatchSchemaDefinition> {
}
/**
 * Batch contact-enrichment eligibility states and available sources for requested person UUIDs.
 *
 * @openapiSchema ContactEnrichmentEligibilityBatch
 * @contractShape contact.enrichment-eligibility-batch
 * @contractRole canonical
 */
export declare const ContactEnrichmentEligibilityBatchSchema: z.ZodType<ContactEnrichmentEligibilityBatchDefinition, ContactEnrichmentEligibilityBatchSchemaInput>;
export type ContactEnrichmentEligibilityBatch = z.infer<typeof ContactEnrichmentEligibilityBatchSchema>;
export {};
