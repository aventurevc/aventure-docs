import { z } from "zod/v4";
/**
 * MATCHED returned a corroborated contact, NO_MATCH found no corroborated contact, and UNAVAILABLE withheld the result because the person is suppressed.
 *
 * @openapiSchema ContactEnrichmentOutcome
 * @contractShape contact.enrichment-outcome
 * @contractRole canonical
 */
export declare const ContactEnrichmentOutcomeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type ContactEnrichmentOutcome = z.infer<typeof ContactEnrichmentOutcomeSchema>;
