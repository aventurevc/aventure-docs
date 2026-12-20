import { z } from "zod/v4";
/**
 * Eligibility state for person contact enrichment on a person profile.
 *
 * @openapiSchema ContactEnrichmentState
 * @contractShape contact.enrichment-state
 * @contractRole canonical
 */
export declare const ContactEnrichmentStateSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type ContactEnrichmentState = z.infer<typeof ContactEnrichmentStateSchema>;
