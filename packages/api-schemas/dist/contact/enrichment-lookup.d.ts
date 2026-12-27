import { z } from "zod/v4";
declare const ContactEnrichmentLookupSchemaDefinition: z.ZodObject<{
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    emailPermit: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    emailStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    outcome: z.ZodUnion<readonly [z.ZodEnum<{
        MATCHED: "MATCHED";
        NO_MATCH: "NO_MATCH";
        UNAVAILABLE: "UNAVAILABLE";
    }>, z.ZodString]> & {
        enum: {
            MATCHED: "MATCHED";
            NO_MATCH: "NO_MATCH";
            UNAVAILABLE: "UNAVAILABLE";
        };
    };
    phone: z.ZodArray<z.ZodType<{
        dncStatus?: string | null | undefined;
        number: string;
    }, import("./enrichment-phone.ts").ContactEnrichmentPhoneSchemaInput, z.core.$ZodTypeInternals<{
        dncStatus?: string | null | undefined;
        number: string;
    }, import("./enrichment-phone.ts").ContactEnrichmentPhoneSchemaInput>>>;
    serverKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sourceType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        MANAGED_TREG: "MANAGED_TREG";
        USER_APOLLO: "USER_APOLLO";
        USER_TREG: "USER_TREG";
    }>, z.ZodString]> & {
        enum: {
            MANAGED_TREG: "MANAGED_TREG";
            USER_APOLLO: "USER_APOLLO";
            USER_TREG: "USER_TREG";
        };
    }>>;
}, z.core.$strip>;
type ContactEnrichmentLookupDefinition = z.infer<typeof ContactEnrichmentLookupSchemaDefinition>;
export interface ContactEnrichmentLookupSchemaInput extends z.input<typeof ContactEnrichmentLookupSchemaDefinition> {
}
/**
 * Contact details from a provider lookup or the caller's own history. An address from sent mail alone carries no provider verification status.
 *
 * @openapiSchema ContactEnrichmentLookup
 * @contractShape contact.enrichment-lookup
 * @contractRole canonical
 */
export declare const ContactEnrichmentLookupSchema: z.ZodType<ContactEnrichmentLookupDefinition, ContactEnrichmentLookupSchemaInput>;
export type ContactEnrichmentLookup = z.infer<typeof ContactEnrichmentLookupSchema>;
export {};
