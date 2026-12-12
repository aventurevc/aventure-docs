import { z } from "zod/v4";
/**
 * Server admission for one terminal transition
 *
 * @openapiSchema HarnessRunTerminalDecision
 * @contractShape harness.run-terminal-decision
 * @contractRole canonical
 */
export declare const HarnessRunTerminalDecisionSchema: z.ZodObject<{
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
}, z.core.$strip>;
export interface HarnessRunTerminalDecisionSchemaInput extends z.input<typeof HarnessRunTerminalDecisionSchema> {
}
export type HarnessRunTerminalDecision = z.infer<typeof HarnessRunTerminalDecisionSchema>;
