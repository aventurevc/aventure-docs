import { z } from "zod/v4";
declare const EnrichmentSchemaDefinition: z.ZodObject<{
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    record: z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>;
    refusal: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>;
    run: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        attempt: z.ZodInt;
        callerCanFollowRun: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        chassis: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            "claude-agent-sdk": "claude-agent-sdk";
            "flat-pipeline": "flat-pipeline";
            "mistral-vibe": "mistral-vibe";
            "muse-code": "muse-code";
            "pi-agent-sdk": "pi-agent-sdk";
        }>, z.ZodString]> & {
            enum: {
                "claude-agent-sdk": "claude-agent-sdk";
                "flat-pipeline": "flat-pipeline";
                "mistral-vibe": "mistral-vibe";
                "muse-code": "muse-code";
                "pi-agent-sdk": "pi-agent-sdk";
            };
        }>>;
        chassisRouted: z.ZodOptional<z.ZodBoolean>;
        createdAt: z.ZodISODateTime;
        entitySlug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        environment: z.ZodOptional<z.ZodEnum<{
            development: "development";
            production: "production";
            staging: "staging";
            unassigned: "unassigned";
        }>>;
        error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        execution: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            DIRECT: "DIRECT";
            ENGINE: "ENGINE";
        }>, z.ZodString]> & {
            enum: {
                DIRECT: "DIRECT";
                ENGINE: "ENGINE";
            };
        }>>;
        failureClass: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        finishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        firstStart: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        followUpAdmission: z.ZodOptional<z.ZodEnum<{
            PENDING: "PENDING";
            REJECTED: "REJECTED";
            SETTLED: "SETTLED";
            UNTRACKED: "UNTRACKED";
        }>>;
        hasSourceDocument: z.ZodBoolean;
        id: z.ZodUUID;
        iteration: z.ZodInt;
        lane: z.ZodUnion<readonly [z.ZodEnum<{
            background: "background";
            bulk: "bulk";
            interactive: "interactive";
            live: "live";
        }>, z.ZodString]> & {
            enum: {
                background: "background";
                bulk: "bulk";
                interactive: "interactive";
                live: "live";
            };
        };
        latestStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        llmApi: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            anthropic: "anthropic";
            "openai-chat": "openai-chat";
            "openai-responses": "openai-responses";
        }>>>;
        maxIteration: z.ZodOptional<z.ZodInt>;
        maxScoutConcurrent: z.ZodOptional<z.ZodInt>;
        mode: z.ZodEnum<{
            COMPREHENSIVE: "COMPREHENSIVE";
            INDIVIDUAL: "INDIVIDUAL";
        }>;
        model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        modelRouted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        nextAttemptAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        researchAllowanceType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            COMPANY: "COMPANY";
            ENTITY_BRAND: "ENTITY_BRAND";
            ENTITY_VIEW: "ENTITY_VIEW";
            PERSON: "PERSON";
            PERSON_VIEW: "PERSON_VIEW";
            WEB_SEARCH: "WEB_SEARCH";
        }>, z.ZodString]> & {
            enum: {
                COMPANY: "COMPANY";
                ENTITY_BRAND: "ENTITY_BRAND";
                ENTITY_VIEW: "ENTITY_VIEW";
                PERSON: "PERSON";
                PERSON_VIEW: "PERSON_VIEW";
                WEB_SEARCH: "WEB_SEARCH";
            };
        }>>;
        researchOutcome: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            BLOCKED: "BLOCKED";
            PARTIAL: "PARTIAL";
        }>, z.ZodString]> & {
            enum: {
                BLOCKED: "BLOCKED";
                PARTIAL: "PARTIAL";
            };
        }>>;
        resumeSafeUntil: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        startedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        status: z.ZodEnum<{
            completed: "completed";
            failed: "failed";
            queued: "queued";
            running: "running";
            stopped: "stopped";
        }>;
        subagentModel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        subagentModelRouted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        subjectEntity: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            id: z.ZodUUID;
            logoSquare: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            nameBrand: z.ZodString;
            publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            slug: z.ZodString;
        }, z.core.$strip>>>;
        subjectPerson: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            employerName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodUUID;
            nameDisplay: z.ZodString;
            roleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            slug: z.ZodString;
        }, z.core.$strip>>>;
        taskPresetKey: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        terminalDecision: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            engineId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            executionStartAfterSequence: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            finishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            iteration: z.ZodInt;
            lockedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            noWriteOutcome: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                ALREADY_PRESENT: "ALREADY_PRESENT";
                DISTINCT_PERSON_PAIR: "DISTINCT_PERSON_PAIR";
                NO_LEADS: "NO_LEADS";
                STILL_OPERATING: "STILL_OPERATING";
                UNRESOLVED: "UNRESOLVED";
            }>, z.ZodString]> & {
                enum: {
                    ALREADY_PRESENT: "ALREADY_PRESENT";
                    DISTINCT_PERSON_PAIR: "DISTINCT_PERSON_PAIR";
                    NO_LEADS: "NO_LEADS";
                    STILL_OPERATING: "STILL_OPERATING";
                    UNRESOLVED: "UNRESOLVED";
                };
            }>>;
            requesterRemoved: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            sequence: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            status: z.ZodEnum<{
                completed: "completed";
                failed: "failed";
                queued: "queued";
                running: "running";
                stopped: "stopped";
            }>;
            suppressionEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            suppressionProvenanceEventId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            verifiedRepair: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                acquisitionBuyer: z.ZodType<{
                    finding: {
                        end?: number | null | undefined;
                        evidenceView?: string | null | undefined;
                        gateId?: string | null | undefined;
                        quote?: string | undefined;
                        sourceDocumentId?: string | null | undefined;
                        sourceUrl: string;
                        start?: number | null | undefined;
                        statement?: string | undefined;
                        writerSurface?: string | null | undefined;
                    };
                    proposedBuyerEntityId: string;
                    relationshipId: number;
                    storedBuyerEntityId: string;
                }, import("../harness/acquisition-buyer-discrepancy.ts").HarnessAcquisitionBuyerDiscrepancySchemaInput, z.core.$ZodTypeInternals<{
                    finding: {
                        end?: number | null | undefined;
                        evidenceView?: string | null | undefined;
                        gateId?: string | null | undefined;
                        quote?: string | undefined;
                        sourceDocumentId?: string | null | undefined;
                        sourceUrl: string;
                        start?: number | null | undefined;
                        statement?: string | undefined;
                        writerSurface?: string | null | undefined;
                    };
                    proposedBuyerEntityId: string;
                    relationshipId: number;
                    storedBuyerEntityId: string;
                }, import("../harness/acquisition-buyer-discrepancy.ts").HarnessAcquisitionBuyerDiscrepancySchemaInput>>;
                catalogRevision: z.ZodInt;
                entityId: z.ZodUUID;
                taskKey: z.ZodString;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        type: z.ZodEnum<{
            ENRICHMENT: "ENRICHMENT";
            TASK: "TASK";
        }>;
        updatedAt: z.ZodISODateTime;
        url: z.ZodString;
        userPrompt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type EnrichmentDefinition = z.infer<typeof EnrichmentSchemaDefinition>;
export interface EnrichmentSchemaInput extends z.input<typeof EnrichmentSchemaDefinition> {
}
/**
 * One requested record's batch enrichment outcome: the filed run or the refusal
 *
 * @openapiSchema Enrichment
 * @contractShape enrichment.enrichment
 * @contractRole canonical
 */
export declare const EnrichmentSchema: z.ZodType<EnrichmentDefinition, EnrichmentSchemaInput>;
export type Enrichment = z.infer<typeof EnrichmentSchema>;
export {};
