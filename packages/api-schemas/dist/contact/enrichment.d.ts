import { z } from "zod/v4";
declare const ContactEnrichmentSchemaDefinition: z.ZodObject<{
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
    state: z.ZodUnion<readonly [z.ZodEnum<{
        AUTHORIZATION_REQUIRED: "AUTHORIZATION_REQUIRED";
        CONNECT_REQUIRED: "CONNECT_REQUIRED";
        OPTED_OUT: "OPTED_OUT";
        PLAN_REQUIRED: "PLAN_REQUIRED";
        READY: "READY";
    }>, z.ZodString]> & {
        enum: {
            AUTHORIZATION_REQUIRED: "AUTHORIZATION_REQUIRED";
            CONNECT_REQUIRED: "CONNECT_REQUIRED";
            OPTED_OUT: "OPTED_OUT";
            PLAN_REQUIRED: "PLAN_REQUIRED";
            READY: "READY";
        };
    };
    tregConfirmationRequired: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type ContactEnrichmentDefinition = z.infer<typeof ContactEnrichmentSchemaDefinition>;
export interface ContactEnrichmentSchemaInput extends z.input<typeof ContactEnrichmentSchemaDefinition> {
}
/**
 * Whether the signed-in caller can enrich contact info for this person and which built-in or user-connected providers are available. Opted-out people return only OPTED_OUT.
 *
 * @openapiSchema ContactEnrichment
 * @contractShape contact.enrichment
 * @contractRole canonical
 */
export declare const ContactEnrichmentSchema: z.ZodType<ContactEnrichmentDefinition, ContactEnrichmentSchemaInput>;
export type ContactEnrichment = z.infer<typeof ContactEnrichmentSchema>;
export {};
