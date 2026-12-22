import { z } from "zod/v4";
declare const PageHarnessRunSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                }, import("./acquisition-buyer-discrepancy.ts").HarnessAcquisitionBuyerDiscrepancySchemaInput, z.core.$ZodTypeInternals<{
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
                }, import("./acquisition-buyer-discrepancy.ts").HarnessAcquisitionBuyerDiscrepancySchemaInput>>;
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
    empty: z.ZodOptional<z.ZodBoolean>;
    first: z.ZodOptional<z.ZodBoolean>;
    last: z.ZodOptional<z.ZodBoolean>;
    number: z.ZodOptional<z.ZodInt>;
    numberOfElements: z.ZodOptional<z.ZodInt>;
    pageable: z.ZodOptional<z.ZodObject<{
        offset: z.ZodOptional<z.ZodNumber>;
        paged: z.ZodOptional<z.ZodBoolean>;
        pageNumber: z.ZodOptional<z.ZodInt>;
        pageSize: z.ZodOptional<z.ZodInt>;
        sort: z.ZodOptional<z.ZodObject<{
            empty: z.ZodOptional<z.ZodBoolean>;
            sorted: z.ZodOptional<z.ZodBoolean>;
            unsorted: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        unpaged: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    size: z.ZodOptional<z.ZodInt>;
    sort: z.ZodOptional<z.ZodObject<{
        empty: z.ZodOptional<z.ZodBoolean>;
        sorted: z.ZodOptional<z.ZodBoolean>;
        unsorted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    totalElements: z.ZodOptional<z.ZodNumber>;
    totalPages: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
type PageHarnessRunDefinition = z.infer<typeof PageHarnessRunSchemaDefinition>;
export interface PageHarnessRunSchemaInput extends z.input<typeof PageHarnessRunSchemaDefinition> {
}
/**
 * @openapiSchema PageHarnessRun
 * @contractShape harness.page-run
 * @contractRole canonical
 * @ownerModule harness/page-run.ts
 */
export declare const PageHarnessRunSchema: z.ZodType<PageHarnessRunDefinition, PageHarnessRunSchemaInput>;
export type PageHarnessRun = z.infer<typeof PageHarnessRunSchema>;
export {};
