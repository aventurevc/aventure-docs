// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EnrichmentRefusalTypeSchemaKnownMembers = z.enum([
    "NOT_FOUND",
    "ALLOWANCE_EXHAUSTED",
    "AMBIGUOUS",
    "SUBSCRIPTION_REQUIRED",
    "TURN_CAPPED",
    "ALREADY_REQUESTED",
    "RECENTLY_UPDATED",
    "REQUEST_BLOCKED",
    "RATE_LIMITED",
]);
/**
 * Why a batch enrichment filed no run: NOT_FOUND for an unknown record; ALLOWANCE_EXHAUSTED when the record's company or person research allowance is spent and Pay as You Go Usage is off or at its spend cap or prepaid credit; AMBIGUOUS when the record's profile matches more than one current record; TURN_CAPPED when a queued run has reached its turn limit and cannot accept an edit; SUBSCRIPTION_REQUIRED when the subscription stopped covering research mid-batch, such as Pay as You Go Usage while past due; ALREADY_REQUESTED when a run for the record is already queued or running; RECENTLY_UPDATED when the record was researched recently; REQUEST_BLOCKED when the record's latest run ended blocked and the same request cannot run again yet; RATE_LIMITED when the account's enrichment queue quota is full. Readers accept members they do not yet know
 *
 * @openapiSchema EnrichmentRefusalType
 * @contractShape enrichment.refusal-type
 * @contractRole canonical
 */
export const EnrichmentRefusalTypeSchema = Object.assign(z.union([EnrichmentRefusalTypeSchemaKnownMembers, z.string()]), { enum: EnrichmentRefusalTypeSchemaKnownMembers.enum });
