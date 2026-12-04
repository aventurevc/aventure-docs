import { z } from "zod/v4";
declare const HarnessRunDetailSchemaDefinition: z.ZodObject<{
    entity: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        id: z.ZodUUID;
        image: z.ZodType<{
            hasOwnLogo?: boolean | null | undefined;
            isMonogram: boolean;
            logo?: string | null | undefined;
            logoSquare?: string | null | undefined;
            logoSquareHash?: string | null | undefined;
            logoSquareVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
            logoVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
        }, import("../entity/image.ts").EntityImageSchemaInput, z.core.$ZodTypeInternals<{
            hasOwnLogo?: boolean | null | undefined;
            isMonogram: boolean;
            logo?: string | null | undefined;
            logoSquare?: string | null | undefined;
            logoSquareHash?: string | null | undefined;
            logoSquareVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
            logoVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
        }, import("../entity/image.ts").EntityImageSchemaInput>>;
        lastModifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        nameAlias: z.ZodArray<z.ZodObject<{
            displayable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            name: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                alternativeDba: "alternativeDba";
                relatedLegal: "relatedLegal";
            }>>>;
        }, z.core.$strip>>;
        nameBrand: z.ZodString;
        nameLegal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        operatingStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publicId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        sitemap: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            hasAcquisitions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
            hasAnalysis: z.ZodBoolean;
            hasEmployees: z.ZodBoolean;
            hasFundraising: z.ZodBoolean;
            hasNews: z.ZodBoolean;
            productServiceSlug: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>>;
        slug: z.ZodString;
        typeRecord: z.ZodEnum<{
            "Business Line": "Business Line";
            Company: "Company";
            Fund: "Fund";
            Government: "Government";
            "Investment Firm": "Investment Firm";
            Nonprofit: "Nonprofit";
            Organization: "Organization";
            Product: "Product";
            Service: "Service";
        }>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    }, z.core.$strip>>>;
    followUp: z.ZodOptional<z.ZodObject<{
        admission: z.ZodEnum<{
            PENDING: "PENDING";
            REJECTED: "REJECTED";
            SETTLED: "SETTLED";
            UNTRACKED: "UNTRACKED";
        }>;
        hasMore: z.ZodBoolean;
        runId: z.ZodArray<z.ZodUUID>;
    }, z.core.$strip>>;
    lastEventAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    latestStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        complete: z.ZodBoolean;
        entitySlug: z.ZodNullable<z.ZodString>;
        gateRemaining: z.ZodArray<z.ZodString>;
        note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        requestOutcome: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
            quote?: string | null | undefined;
            reason?: string | null | undefined;
            request: string;
            status: string;
            textId?: number | null | undefined;
        }, import("./run-request-outcome.ts").HarnessRunRequestOutcomeSchemaInput, z.core.$ZodTypeInternals<{
            quote?: string | null | undefined;
            reason?: string | null | undefined;
            request: string;
            status: string;
            textId?: number | null | undefined;
        }, import("./run-request-outcome.ts").HarnessRunRequestOutcomeSchemaInput>>>>>;
        whatElseRemaining: z.ZodArray<z.ZodString>;
        writeThisIteration: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>>;
    provider: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        id: z.ZodUUID;
        image: z.ZodType<{
            hasOwnLogo?: boolean | null | undefined;
            isMonogram: boolean;
            logo?: string | null | undefined;
            logoSquare?: string | null | undefined;
            logoSquareHash?: string | null | undefined;
            logoSquareVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
            logoVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
        }, import("../entity/image.ts").EntityImageSchemaInput, z.core.$ZodTypeInternals<{
            hasOwnLogo?: boolean | null | undefined;
            isMonogram: boolean;
            logo?: string | null | undefined;
            logoSquare?: string | null | undefined;
            logoSquareHash?: string | null | undefined;
            logoSquareVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
            logoVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
        }, import("../entity/image.ts").EntityImageSchemaInput>>;
        lastModifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        nameAlias: z.ZodArray<z.ZodObject<{
            displayable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            name: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                alternativeDba: "alternativeDba";
                relatedLegal: "relatedLegal";
            }>>>;
        }, z.core.$strip>>;
        nameBrand: z.ZodString;
        nameLegal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        operatingStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publicId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        sitemap: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            hasAcquisitions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
            hasAnalysis: z.ZodBoolean;
            hasEmployees: z.ZodBoolean;
            hasFundraising: z.ZodBoolean;
            hasNews: z.ZodBoolean;
            productServiceSlug: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>>;
        slug: z.ZodString;
        typeRecord: z.ZodEnum<{
            "Business Line": "Business Line";
            Company: "Company";
            Fund: "Fund";
            Government: "Government";
            "Investment Firm": "Investment Firm";
            Nonprofit: "Nonprofit";
            Organization: "Organization";
            Product: "Product";
            Service: "Service";
        }>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    }, z.core.$strip>>>;
    publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    report: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        paragraph: z.ZodArray<z.ZodType<{
            source: {
                quote: string;
                title?: string | null | undefined;
                url: string;
            }[];
            text: string;
        }, import("../research/run-report-paragraph.ts").ResearchRunReportParagraphSchemaInput, z.core.$ZodTypeInternals<{
            source: {
                quote: string;
                title?: string | null | undefined;
                url: string;
            }[];
            text: string;
        }, import("../research/run-report-paragraph.ts").ResearchRunReportParagraphSchemaInput>>>;
    }, z.core.$strip>>>;
    run: z.ZodObject<{
        attempt: z.ZodInt;
        callerCanFollowRun: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        chassis: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            "claude-agent-sdk": "claude-agent-sdk";
            "mistral-vibe": "mistral-vibe";
            "pi-agent-sdk": "pi-agent-sdk";
        }>, z.ZodString]> & {
            enum: {
                "claude-agent-sdk": "claude-agent-sdk";
                "mistral-vibe": "mistral-vibe";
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
        taskPresetKey: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        terminalDecision: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            engineId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            finishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            iteration: z.ZodInt;
            lockedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            noWriteOutcome: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                ALREADY_PRESENT: "ALREADY_PRESENT";
                NO_LEADS: "NO_LEADS";
                STILL_OPERATING: "STILL_OPERATING";
                UNRESOLVED: "UNRESOLVED";
            }>, z.ZodString]> & {
                enum: {
                    ALREADY_PRESENT: "ALREADY_PRESENT";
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
        }, z.core.$strip>>>;
        type: z.ZodEnum<{
            ENRICHMENT: "ENRICHMENT";
            TASK: "TASK";
        }>;
        updatedAt: z.ZodISODateTime;
        url: z.ZodString;
        userPrompt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>;
type HarnessRunDetailDefinition = z.infer<typeof HarnessRunDetailSchemaDefinition>;
export interface HarnessRunDetailSchemaInput extends z.input<typeof HarnessRunDetailSchemaDefinition> {
}
/**
 * Research run with the profile it resolved to
 *
 * @openapiSchema HarnessRunDetail
 * @endpoint GET /v1/research/runs/{runId}
 * @contractShape harness.run-detail
 * @contractRole canonical
 */
export declare const HarnessRunDetailSchema: z.ZodType<HarnessRunDetailDefinition, HarnessRunDetailSchemaInput>;
export type HarnessRunDetail = z.infer<typeof HarnessRunDetailSchema>;
export {};
//# sourceMappingURL=run-detail.d.ts.map