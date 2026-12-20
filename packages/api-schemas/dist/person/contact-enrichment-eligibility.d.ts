import { z } from "zod/v4";
declare const PersonContactEnrichmentEligibilitySchemaDefinition: z.ZodObject<{
    personId: z.ZodUUID;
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
type PersonContactEnrichmentEligibilityDefinition = z.infer<typeof PersonContactEnrichmentEligibilitySchemaDefinition>;
export interface PersonContactEnrichmentEligibilitySchemaInput extends z.input<typeof PersonContactEnrichmentEligibilitySchemaDefinition> {
}
/**
 * Contact-enrichment eligibility state for one requested person UUID.
 *
 * @openapiSchema PersonContactEnrichmentEligibility
 * @contractShape person.contact-enrichment-eligibility
 * @contractRole canonical
 */
export declare const PersonContactEnrichmentEligibilitySchema: z.ZodType<PersonContactEnrichmentEligibilityDefinition, PersonContactEnrichmentEligibilitySchemaInput>;
export type PersonContactEnrichmentEligibility = z.infer<typeof PersonContactEnrichmentEligibilitySchema>;
export {};
