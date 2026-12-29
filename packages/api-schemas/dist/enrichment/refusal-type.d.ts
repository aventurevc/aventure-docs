import { z } from "zod/v4";
/**
 * Why a batch enrichment filed no run: NOT_FOUND for an unknown record; ALLOWANCE_EXHAUSTED when the record's company or person research allowance is spent and Pay as You Go Usage is off or at its spend cap or prepaid credit; AMBIGUOUS when the record's profile matches more than one current record; TURN_CAPPED when a queued run has reached its turn limit and cannot accept an edit; SUBSCRIPTION_REQUIRED when the subscription stopped covering research mid-batch, such as Pay as You Go Usage while past due; ALREADY_REQUESTED when a run for the record is already queued or running; RECENTLY_UPDATED when the record was researched recently; REQUEST_BLOCKED when the record's latest run ended blocked and the same request cannot run again yet; RATE_LIMITED when the account's enrichment queue quota is full. Readers accept members they do not yet know
 *
 * @openapiSchema EnrichmentRefusalType
 * @contractShape enrichment.refusal-type
 * @contractRole canonical
 */
export declare const EnrichmentRefusalTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ALLOWANCE_EXHAUSTED: "ALLOWANCE_EXHAUSTED";
    ALREADY_REQUESTED: "ALREADY_REQUESTED";
    AMBIGUOUS: "AMBIGUOUS";
    NOT_FOUND: "NOT_FOUND";
    RATE_LIMITED: "RATE_LIMITED";
    RECENTLY_UPDATED: "RECENTLY_UPDATED";
    REQUEST_BLOCKED: "REQUEST_BLOCKED";
    SUBSCRIPTION_REQUIRED: "SUBSCRIPTION_REQUIRED";
    TURN_CAPPED: "TURN_CAPPED";
}>, z.ZodString]> & {
    enum: {
        ALLOWANCE_EXHAUSTED: "ALLOWANCE_EXHAUSTED";
        ALREADY_REQUESTED: "ALREADY_REQUESTED";
        AMBIGUOUS: "AMBIGUOUS";
        NOT_FOUND: "NOT_FOUND";
        RATE_LIMITED: "RATE_LIMITED";
        RECENTLY_UPDATED: "RECENTLY_UPDATED";
        REQUEST_BLOCKED: "REQUEST_BLOCKED";
        SUBSCRIPTION_REQUIRED: "SUBSCRIPTION_REQUIRED";
        TURN_CAPPED: "TURN_CAPPED";
    };
};
export type EnrichmentRefusalType = z.infer<typeof EnrichmentRefusalTypeSchema>;
