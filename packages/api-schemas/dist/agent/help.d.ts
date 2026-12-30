import { z } from "zod/v4";
declare const AgentHelpSchemaDefinition: z.ZodObject<{
    answer: z.ZodString;
    citation: z.ZodArray<z.ZodType<{
        billingAccess?: string | null | undefined;
        excerpt: string;
        sourceId: string;
        sourceType: string;
        sourceVersion?: string | null | undefined;
    }, import("../help/citation.ts").HelpCitationSchemaInput, z.core.$ZodTypeInternals<{
        billingAccess?: string | null | undefined;
        excerpt: string;
        sourceId: string;
        sourceType: string;
        sourceVersion?: string | null | undefined;
    }, import("../help/citation.ts").HelpCitationSchemaInput>>>;
    confidence: z.ZodEnum<{
        HIGH: "HIGH";
        LOW: "LOW";
        MEDIUM: "MEDIUM";
    }>;
    resolution: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        candidate: z.ZodArray<z.ZodType<{
            billingAccess?: string | null | undefined;
            excerpt: string;
            sourceId: string;
            sourceType: string;
            sourceVersion?: string | null | undefined;
        }, import("../help/citation.ts").HelpCitationSchemaInput, z.core.$ZodTypeInternals<{
            billingAccess?: string | null | undefined;
            excerpt: string;
            sourceId: string;
            sourceType: string;
            sourceVersion?: string | null | undefined;
        }, import("../help/citation.ts").HelpCitationSchemaInput>>>;
        operationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        outcome: z.ZodUnion<readonly [z.ZodEnum<{
            ABSTAIN: "ABSTAIN";
            CLARIFY: "CLARIFY";
            OPERATION_ADVICE: "OPERATION_ADVICE";
            TASK_PLAN: "TASK_PLAN";
        }>, z.ZodString]> & {
            enum: {
                ABSTAIN: "ABSTAIN";
                CLARIFY: "CLARIFY";
                OPERATION_ADVICE: "OPERATION_ADVICE";
                TASK_PLAN: "TASK_PLAN";
            };
        };
        probability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        taskKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        taskPlan: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            catalogRevision: z.ZodOptional<z.ZodInt>;
            findingQuoteMinLength: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            gateId: z.ZodOptional<z.ZodArray<z.ZodString>>;
            input: z.ZodArray<z.ZodObject<{
                allowedValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodString;
                key: z.ZodString;
                required: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
                type: z.ZodUnion<readonly [z.ZodEnum<{
                    ENTITY: "ENTITY";
                    FACT: "FACT";
                    NEWS: "NEWS";
                    TEXT: "TEXT";
                    WRITER_BRIEF: "WRITER_BRIEF";
                }>, z.ZodString]> & {
                    enum: {
                        ENTITY: "ENTITY";
                        FACT: "FACT";
                        NEWS: "NEWS";
                        TEXT: "TEXT";
                        WRITER_BRIEF: "WRITER_BRIEF";
                    };
                };
            }, z.core.$strip>>;
            layer: z.ZodOptional<z.ZodArray<z.ZodType<{
                action: {
                    cliCommand: string;
                    cliInvocation?: {
                        alternative?: {
                            bodyPath?: string[] | undefined;
                            command: string;
                            contentType: string;
                            note?: string | null | undefined;
                            requiredBodyPath?: string[] | undefined;
                        }[] | undefined;
                        bodyPath?: string[] | undefined;
                        command: string;
                        contentType?: string | null | undefined;
                        fixedBodyField?: {
                            path: string;
                            value: string;
                        }[] | undefined;
                        jsonTemplate?: string | null | undefined;
                        note?: string | null | undefined;
                        requiredBodyPath?: string[] | undefined;
                        requiredRowPath?: string[] | undefined;
                    } | null | undefined;
                    condition?: string | null | undefined;
                    intent: string;
                    label: string;
                    mcpTool?: string | null | undefined;
                    required?: boolean | undefined;
                    stepKey: string;
                }[];
                alternateOutcome?: string[] | undefined;
                depth: number;
                gateId?: string[] | undefined;
                layerKey: string;
                mode: "CHOOSE_ONE" | "IN_ORDER" | "SIDE_BY_SIDE";
                requiresLayerKey?: string[] | undefined;
                title: string;
            }, import("../harness/task-plan-layer.ts").HarnessTaskPlanLayerSchemaInput, z.core.$ZodTypeInternals<{
                action: {
                    cliCommand: string;
                    cliInvocation?: {
                        alternative?: {
                            bodyPath?: string[] | undefined;
                            command: string;
                            contentType: string;
                            note?: string | null | undefined;
                            requiredBodyPath?: string[] | undefined;
                        }[] | undefined;
                        bodyPath?: string[] | undefined;
                        command: string;
                        contentType?: string | null | undefined;
                        fixedBodyField?: {
                            path: string;
                            value: string;
                        }[] | undefined;
                        jsonTemplate?: string | null | undefined;
                        note?: string | null | undefined;
                        requiredBodyPath?: string[] | undefined;
                        requiredRowPath?: string[] | undefined;
                    } | null | undefined;
                    condition?: string | null | undefined;
                    intent: string;
                    label: string;
                    mcpTool?: string | null | undefined;
                    required?: boolean | undefined;
                    stepKey: string;
                }[];
                alternateOutcome?: string[] | undefined;
                depth: number;
                gateId?: string[] | undefined;
                layerKey: string;
                mode: "CHOOSE_ONE" | "IN_ORDER" | "SIDE_BY_SIDE";
                requiresLayerKey?: string[] | undefined;
                title: string;
            }, import("../harness/task-plan-layer.ts").HarnessTaskPlanLayerSchemaInput>>>>;
            noWriteCompletion: z.ZodOptional<z.ZodBoolean>;
            noWriteOutcome: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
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
            requiredMutationOperation: z.ZodOptional<z.ZodArray<z.ZodString>>;
            step: z.ZodArray<z.ZodType<{
                cliCommand: string;
                cliInvocation?: {
                    alternative?: {
                        bodyPath?: string[] | undefined;
                        command: string;
                        contentType: string;
                        note?: string | null | undefined;
                        requiredBodyPath?: string[] | undefined;
                    }[] | undefined;
                    bodyPath?: string[] | undefined;
                    command: string;
                    contentType?: string | null | undefined;
                    fixedBodyField?: {
                        path: string;
                        value: string;
                    }[] | undefined;
                    jsonTemplate?: string | null | undefined;
                    note?: string | null | undefined;
                    requiredBodyPath?: string[] | undefined;
                    requiredRowPath?: string[] | undefined;
                } | null | undefined;
                mcpTool?: string | null | undefined;
                step: {
                    childOrder?: "CHOOSE_ONE" | "IN_ORDER" | "SIDE_BY_SIDE" | null | undefined;
                    condition?: string | null | undefined;
                    instruction: string;
                    operationId: string;
                    parentStepKey?: string | null | undefined;
                    planTaskKey?: string[] | undefined;
                    publishesAnalysis?: boolean | undefined;
                    requiresStepKey?: string[] | undefined;
                    stepKey?: string | undefined;
                    structuralRoleVerdictRequired?: boolean | null | undefined;
                    title?: string | null | undefined;
                };
                title?: string | null | undefined;
                writeGuidance?: {
                    body: string;
                    expectation: string;
                    method: string[];
                    override: string;
                    reject: string[];
                    typeCatalog: string;
                } | null | undefined;
                writeGuidanceId?: string | null | undefined;
            }, import("../harness/task-plan-step.ts").HarnessTaskPlanStepSchemaInput, z.core.$ZodTypeInternals<{
                cliCommand: string;
                cliInvocation?: {
                    alternative?: {
                        bodyPath?: string[] | undefined;
                        command: string;
                        contentType: string;
                        note?: string | null | undefined;
                        requiredBodyPath?: string[] | undefined;
                    }[] | undefined;
                    bodyPath?: string[] | undefined;
                    command: string;
                    contentType?: string | null | undefined;
                    fixedBodyField?: {
                        path: string;
                        value: string;
                    }[] | undefined;
                    jsonTemplate?: string | null | undefined;
                    note?: string | null | undefined;
                    requiredBodyPath?: string[] | undefined;
                    requiredRowPath?: string[] | undefined;
                } | null | undefined;
                mcpTool?: string | null | undefined;
                step: {
                    childOrder?: "CHOOSE_ONE" | "IN_ORDER" | "SIDE_BY_SIDE" | null | undefined;
                    condition?: string | null | undefined;
                    instruction: string;
                    operationId: string;
                    parentStepKey?: string | null | undefined;
                    planTaskKey?: string[] | undefined;
                    publishesAnalysis?: boolean | undefined;
                    requiresStepKey?: string[] | undefined;
                    stepKey?: string | undefined;
                    structuralRoleVerdictRequired?: boolean | null | undefined;
                    title?: string | null | undefined;
                };
                title?: string | null | undefined;
                writeGuidance?: {
                    body: string;
                    expectation: string;
                    method: string[];
                    override: string;
                    reject: string[];
                    typeCatalog: string;
                } | null | undefined;
                writeGuidanceId?: string | null | undefined;
            }, import("../harness/task-plan-step.ts").HarnessTaskPlanStepSchemaInput>>>;
            taskKey: z.ZodOptional<z.ZodString>;
            writeGuidanceCatalog: z.ZodOptional<z.ZodArray<z.ZodType<{
                id: string;
                writeGuidance: {
                    body: string;
                    expectation: string;
                    method: string[];
                    override: string;
                    reject: string[];
                    typeCatalog: string;
                };
            }, import("../harness/task-write-guidance-entry.ts").HarnessTaskWriteGuidanceEntrySchemaInput, z.core.$ZodTypeInternals<{
                id: string;
                writeGuidance: {
                    body: string;
                    expectation: string;
                    method: string[];
                    override: string;
                    reject: string[];
                    typeCatalog: string;
                };
            }, import("../harness/task-write-guidance-entry.ts").HarnessTaskWriteGuidanceEntrySchemaInput>>>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type AgentHelpDefinition = z.infer<typeof AgentHelpSchemaDefinition>;
export interface AgentHelpSchemaInput extends z.input<typeof AgentHelpSchemaDefinition> {
}
/**
 * Help answer with citations to the operations it draws on. Unsupported questions abstain (LOW confidence) rather than guess.
 *
 * @openapiSchema AgentHelp
 * @contractShape agent.help
 * @contractRole canonical
 */
export declare const AgentHelpSchema: z.ZodType<AgentHelpDefinition, AgentHelpSchemaInput>;
export type AgentHelp = z.infer<typeof AgentHelpSchema>;
export {};
